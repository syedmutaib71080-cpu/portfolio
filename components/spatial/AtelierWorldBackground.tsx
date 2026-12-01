"use client";

import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform float u_is_mobile;

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdTorus(vec3 p, vec2 t) {
    vec2 q = vec2(length(p.xz) - t.x, p.y);
    return length(q) - t.y;
  }

  float sdBox(vec3 p, vec3 b) {
    vec3 q = abs(p) - b;
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
  }

  // Returns vec2(distance, materialId)
  vec2 mapScene(vec3 p) {
    // Flowing twisted architectural ribbon
    vec3 p1 = p;
    p1.xy *= rot(0.35 + u_scroll * 0.65 + u_mouse.x * 0.22);
    p1.yz *= rot(0.25 + u_time * 0.14 + u_mouse.y * 0.18);
    p1.xz *= rot(p1.y * 0.45 + sin(u_time * 0.25) * 0.35);
    float ribbon = sdTorus(p1, vec2(1.45, 0.26));
    ribbon += 0.08 * sin(p1.x * 3.0 + u_time * 0.4) * sin(p1.z * 2.5);

    // Interlocking orbital ring
    vec3 p2 = p - vec3(-0.35, 0.15, -0.2);
    p2.xz *= rot(-0.65 - u_time * 0.11 + u_mouse.x * 0.28);
    p2.xy *= rot(1.05 + u_scroll * 0.45);
    float ring = sdTorus(p2, vec2(1.85, 0.085));

    // Floating chamfered architectural monolith in deeper space
    vec3 p3 = p - vec3(1.55, -0.85, -1.65);
    p3.xy *= rot(0.4 + u_time * 0.08);
    p3.yz *= rot(-0.3 + u_mouse.y * 0.2);
    float monolith = sdBox(p3, vec3(0.42, 0.95, 0.28)) - 0.06;

    float d = smin(ribbon, ring, 0.28);
    float matId = (ribbon < ring) ? 1.0 : 2.0;

    if (monolith < d) {
      d = monolith;
      matId = 3.0;
    }

    return vec2(d, matId);
  }

  vec3 calcNormal(vec3 p) {
    const float h = 0.0025;
    const vec2 k = vec2(1.0, -1.0);
    return normalize(
      k.xyy * mapScene(p + k.xyy * h).x +
      k.yyx * mapScene(p + k.yyx * h).x +
      k.yxy * mapScene(p + k.yxy * h).x +
      k.xxx * mapScene(p + k.xxx * h).x
    );
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

    // Asymmetrical composition: shift sculpture right on desktop, centered-upper on mobile
    vec2 offset = mix(vec2(-0.42, -0.02), vec2(0.0, -0.18), u_is_mobile);
    vec2 pUv = uv + offset;

    // Deep multi-tone atmospheric backdrop: petrol blue, deep jade, aubergine
    vec3 colPetrol = vec3(0.035, 0.11, 0.18);
    vec3 colJade   = vec3(0.03, 0.15, 0.14);
    vec3 colAuberg = vec3(0.14, 0.055, 0.18);
    vec3 bg = mix(colPetrol, colJade, smoothstep(-0.6, 0.8, v_uv.x - v_uv.y * 0.4));
    bg = mix(bg, colAuberg, smoothstep(0.15, 0.95, v_uv.y * 0.65 + u_scroll * 0.35));

    // Camera setup with smooth mouse + scroll orbit
    vec3 ro = vec3(
      u_mouse.x * 0.45,
      u_mouse.y * 0.32 - u_scroll * 0.25,
      4.4 - u_scroll * 0.35
    );
    vec3 rd = normalize(vec3(pUv, -1.55));

    // Raymarch (36 steps max for integrated GPU efficiency)
    float t = 0.0;
    float matId = 0.0;
    bool hit = false;
    for (int i = 0; i < 36; i++) {
      vec3 pos = ro + rd * t;
      vec2 res = mapScene(pos);
      if (res.x < 0.003) {
        hit = true;
        matId = res.y;
        break;
      }
      t += res.x * 0.92;
      if (t > 9.5) break;
    }

    vec3 col = bg;

    if (hit) {
      vec3 pos = ro + rd * t;
      vec3 nor = calcNormal(pos);
      vec3 viewDir = normalize(ro - pos);

      // Material base colors: Deep Jade, Muted Copper, Dark Petrol
      vec3 matJade   = vec3(0.04, 0.24, 0.22);
      vec3 matCopper = vec3(0.55, 0.26, 0.14);
      vec3 matPetrol = vec3(0.06, 0.16, 0.26);
      vec3 baseCol = (matId < 1.5) ? matJade : (matId < 2.5 ? matCopper : matPetrol);

      // Key light 1: Warm Muted Copper (pointer-responsive)
      vec3 l1Dir = normalize(vec3(1.8 + u_mouse.x * 1.2, 1.4 - u_mouse.y * 0.8, 2.2));
      float diff1 = max(dot(nor, l1Dir), 0.0);
      vec3 h1 = normalize(l1Dir + viewDir);
      float spec1 = pow(max(dot(nor, h1), 0.0), 28.0);

      // Key light 2: Controlled Cyan-Jade reflection
      vec3 l2Dir = normalize(vec3(-2.0 - u_mouse.x * 0.8, -1.0, 1.6));
      float diff2 = max(dot(nor, l2Dir), 0.0);
      vec3 h2 = normalize(l2Dir + viewDir);
      float spec2 = pow(max(dot(nor, h2), 0.0), 36.0);

      // Fresnel rim light: Violet -> Cyan transition
      float fresnel = pow(1.0 - max(dot(nor, viewDir), 0.0), 3.2);
      vec3 rimCol = mix(vec3(0.45, 0.24, 0.85), vec3(0.13, 0.82, 0.92), 0.5 + 0.5 * nor.x);

      vec3 copperLight = vec3(0.88, 0.48, 0.26);
      vec3 cyanLight   = vec3(0.16, 0.78, 0.85);

      col = baseCol * (0.28 + 0.72 * diff1)
          + copperLight * spec1 * 0.48
          + cyanLight * (diff2 * 0.32 + spec2 * 0.55)
          + rimCol * fresnel * 0.72;

      // Distance atmospheric blend back into petrol/aubergine depth
      float fog = smoothstep(2.5, 8.8, t);
      col = mix(col, bg, fog);
    }

    // Localized editorial readability scrims: calm left zone on desktop, lower reading zone on mobile
    float leftScrim = (1.0 - u_is_mobile) * smoothstep(0.58, 0.0, v_uv.x) * 0.42;
    float mobileScrim = u_is_mobile * smoothstep(0.85, 0.15, v_uv.y) * 0.34;
    col = mix(col, vec3(0.022, 0.048, 0.078), max(leftScrim, mobileScrim));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function AtelierWorldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uScroll = gl.getUniformLocation(program, "u_scroll");
    const uMobile = gl.getUniformLocation(program, "u_is_mobile");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer =
      window.matchMedia("(any-pointer: fine)").matches ||
      window.matchMedia("(pointer: fine)").matches;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetScroll = 0;
    let currentScroll = 0;
    let rafId = 0;
    let lastFrameTime = 0;
    const startTime = performance.now();

    const resize = () => {
      const isMobile = window.innerWidth < 768;
      // Cap DPR for integrated Intel GPU & mobile efficiency
      const dpr = isMobile
        ? 1.0
        : Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uMobile, isMobile ? 1.0 : 0.0);
    };

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || e.pointerType === "touch") return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      gl.uniform1f(uTime, reducedMotion ? 0.8 : elapsed);
      gl.uniform2f(uMouse, currentX, currentY);
      gl.uniform1f(uScroll, currentScroll);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = (now: number) => {
      if (document.visibilityState === "hidden") {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Cap at ~45-60fps smoothly to keep integrated Intel GPU cool
      if (now - lastFrameTime >= 16) {
        lastFrameTime = now;
        currentX += (targetX - currentX) * 0.055;
        currentY += (targetY - currentY) * 0.055;
        currentScroll += (targetScroll - currentScroll) * 0.07;
        renderFrame(now);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    updateScroll();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    if (finePointer && !reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    if (reducedMotion) {
      renderFrame(startTime);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (webglFailed) {
    // Graceful sculptural fallback if WebGL is unavailable
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(900px circle at 74% 38%, rgba(16, 86, 82, 0.55), transparent 60%), radial-gradient(700px circle at 25% 75%, rgba(64, 24, 78, 0.45), transparent 65%), #060d14",
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full select-none"
    />
  );
}

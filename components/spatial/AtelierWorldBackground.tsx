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
  uniform float u_pointer_active;
  uniform float u_velocity;
  uniform float u_scroll;
  uniform float u_is_mobile;
  // Each ripple: xy = world-plane origin, z = age in seconds (< 0.0 if inactive), w = strength
  uniform vec4 u_ripples[3];

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdBox(vec3 p, vec3 b) {
    vec3 q = abs(p) - b;
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
  }

  vec3 getCursorWorld(vec2 roXY, vec2 offset) {
    vec2 aspect = u_resolution.xy / min(u_resolution.x, u_resolution.y);
    vec2 cursorUv = u_mouse * 0.5 * aspect + offset;
    return vec3(roXY + cursorUv * 2.7, 0.15);
  }

  float computeRippleField(vec3 p) {
    float disp = 0.0;
    for (int i = 0; i < 3; i++) {
      float age = u_ripples[i].z;
      if (age >= 0.0 && age < 2.8) {
        float radius = age * 2.25;
        float dist = length(p.xy - u_ripples[i].xy);
        float band = exp(-pow((dist - radius) * 2.3, 2.0));
        float decay = exp(-age * 1.5) * u_ripples[i].w;
        float wave = sin((dist - radius) * 8.5);
        disp += band * decay * wave * 0.13;
      }
    }
    return disp;
  }

  // Living Architecture SDF: folded mineral shell, layered copper planes, recessed monolith
  // Returns vec3(distance, materialId, energyIntensity)
  vec3 mapScene(vec3 p, vec3 cursorWorld) {
    vec3 toCursor = p - cursorWorld;
    float cDist = length(toCursor);
    float cursorFalloff = exp(-cDist * cDist * 1.25) * u_pointer_active;
    float spatialWave = sin(cDist * 5.2 - u_time * 2.2);

    // Localized architectural flex near cursor without rotating the entire scene
    vec3 localP = p + normalize(toCursor + vec3(0.0001)) * cursorFalloff * (0.08 + 0.06 * u_velocity) * spatialWave;

    // 1. Folded sculptural mineral shell (cantilevered folded plane)
    vec3 p1 = localP - vec3(0.12, 0.05, 0.0);
    p1.xy *= rot(-0.28 + u_scroll * 0.36 + sin(u_time * 0.11) * 0.05);
    p1.yz *= rot(0.32 + cos(u_time * 0.09) * 0.04 + cursorFalloff * 0.12 * u_mouse.y);
    // Architectural fold along X + gentle curvature
    p1.z += 0.24 * abs(p1.x) - 0.14 * sin(p1.y * 1.35 + u_time * 0.18 + u_scroll * 1.2);
    float shell = sdBox(p1, vec3(1.52, 0.96, 0.09)) - 0.045;
    // Fine architectural fluting detail
    shell += 0.006 * sin(p1.y * 24.0 + p1.x * 4.0);

    // 2. Layered interlocking metallic/copper planes
    vec3 p2 = localP - vec3(-0.22 + u_scroll * 0.26, -0.18 + u_scroll * 0.16, 0.22 - u_scroll * 0.18);
    p2.xz *= rot(0.62 - u_scroll * 0.28 + cursorFalloff * 0.15 * u_mouse.x);
    p2.xy *= rot(0.42 + sin(u_time * 0.1) * 0.04);
    float bladeA = sdBox(p2, vec3(1.22, 0.26, 0.045)) - 0.025;

    vec3 p2b = localP - vec3(0.38 - u_scroll * 0.18, 0.42 - u_scroll * 0.22, -0.32);
    p2b.xz *= rot(-0.48 + u_scroll * 0.22);
    p2b.yz *= rot(0.28 + cos(u_time * 0.08) * 0.04);
    float bladeB = sdBox(p2b, vec3(0.95, 0.2, 0.04)) - 0.02;
    float copperPlanes = smin(bladeA, bladeB, 0.18);

    // 3. Deeper recessed architectural monolith with negative-space aperture
    vec3 p3 = p - vec3(1.05 - u_scroll * 0.22, -0.35 + u_scroll * 0.24, -1.35 + u_scroll * 0.28);
    p3.xy *= rot(0.18 + u_scroll * 0.18);
    p3.yz *= rot(-0.18 + sin(u_time * 0.07) * 0.03);
    float outerMonolith = sdBox(p3, vec3(0.74, 1.32, 0.24)) - 0.05;
    float innerAperture = sdBox(p3 - vec3(-0.08, 0.1, 0.0), vec3(0.32, 0.68, 0.4)) - 0.03;
    float monolith = max(outerMonolith, -innerAperture);

    float d = smin(shell, copperPlanes, 0.12);
    float matId = (shell < copperPlanes) ? 1.0 : 2.0;

    if (monolith < d) {
      d = monolith;
      matId = 3.0;
    }

    float rippleDisp = computeRippleField(p);
    float cursorDisp = -cursorFalloff * (0.075 + 0.045 * u_velocity * (0.5 + 0.5 * spatialWave));
    d += cursorDisp + rippleDisp;

    float energy = clamp(cursorFalloff * (0.55 + 0.45 * u_velocity) + abs(rippleDisp) * 5.5, 0.0, 1.0);
    return vec3(d, matId, energy);
  }

  vec3 calcNormal(vec3 p, vec3 cursorWorld) {
    const float h = 0.0026;
    const vec2 k = vec2(1.0, -1.0);
    return normalize(
      k.xyy * mapScene(p + k.xyy * h, cursorWorld).x +
      k.yyx * mapScene(p + k.yyx * h, cursorWorld).x +
      k.yxy * mapScene(p + k.yxy * h, cursorWorld).x +
      k.xxx * mapScene(p + k.xxx * h, cursorWorld).x
    );
  }

  // Lightweight 2-tap ambient occlusion for architectural crevice depth
  float calcAO(vec3 pos, vec3 nor, vec3 cursorWorld) {
    float occ = 0.0;
    float sca = 1.0;
    for (int i = 0; i < 2; i++) {
      float h = 0.08 + 0.18 * float(i);
      float d = mapScene(pos + h * nor, cursorWorld).x;
      occ += (h - d) * sca;
      sca *= 0.55;
    }
    return clamp(1.0 - 1.6 * occ, 0.22, 1.0);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

    // Asymmetrical composition: place structure right on desktop, centered-upper on mobile
    vec2 offset = mix(vec2(-0.42, -0.02), vec2(0.0, -0.18), u_is_mobile);
    vec2 pUv = uv + offset;

    // Deep obsidian, petrol blue, jade & muted aubergine atmospheric backdrop
    vec3 colObsidian = vec3(0.025, 0.055, 0.09);
    vec3 colPetrol   = vec3(0.035, 0.11, 0.18);
    vec3 colJade     = vec3(0.03, 0.14, 0.135);
    vec3 colAuberg   = vec3(0.12, 0.05, 0.16);
    float idleShift = sin(u_time * 0.12) * 0.05;
    vec3 bg = mix(colObsidian, colPetrol, smoothstep(-0.4, 0.8, v_uv.x - v_uv.y * 0.3 + idleShift));
    bg = mix(bg, colJade, smoothstep(0.2, 0.95, v_uv.x * 0.8 + 0.1));
    bg = mix(bg, colAuberg, smoothstep(0.25, 1.0, v_uv.y * 0.6 + u_scroll * 0.32));

    // Subtle Z-axis parallax on scroll; restrained pointer parallax
    vec3 ro = vec3(
      u_mouse.x * 0.14 * u_pointer_active,
      u_mouse.y * 0.11 * u_pointer_active - u_scroll * 0.22,
      4.55 - u_scroll * 0.42
    );
    vec3 rd = normalize(vec3(pUv, -1.55));
    vec3 cursorWorld = getCursorWorld(ro.xy, offset);

    // Raymarch (36 steps max desktop, 28 steps mobile)
    float t = 0.0;
    float matId = 0.0;
    float energy = 0.0;
    float minDist = 1.0;
    bool hit = false;
    for (int i = 0; i < 36; i++) {
      if (u_is_mobile > 0.5 && i >= 28) break;
      vec3 pos = ro + rd * t;
      vec3 res = mapScene(pos, cursorWorld);
      minDist = min(minDist, res.x);
      if (res.x < 0.003) {
        hit = true;
        matId = res.y;
        energy = res.z;
        break;
      }
      t += res.x * 0.88;
      if (t > 9.5) break;
    }

    vec3 col = bg;

    // Restrained volumetric-style edge scatter near architectural silhouettes
    float scatter = exp(-minDist * 5.2) * 0.11;
    col += vec3(0.08, 0.26, 0.3) * scatter * (1.0 - smoothstep(0.0, 0.55, 1.0 - v_uv.x) * (1.0 - u_is_mobile));

    if (hit) {
      vec3 pos = ro + rd * t;
      vec3 nor = calcNormal(pos, cursorWorld);
      vec3 viewDir = normalize(ro - pos);
      float ao = calcAO(pos, nor, cursorWorld);

      // Architectural materials: Mineral Jade-Slate, Brushed Muted Copper, Deep Obsidian-Petrol
      vec3 matMineral = vec3(0.045, 0.19, 0.185);
      vec3 matCopper  = vec3(0.52, 0.25, 0.14);
      vec3 matPetrol  = vec3(0.045, 0.12, 0.2);
      vec3 baseCol = (matId < 1.5) ? matMineral : (matId < 2.5 ? matCopper : matPetrol);

      // Key light 1: Warm architectural grazing light
      vec3 l1Dir = normalize(vec3(
        1.7 + sin(u_time * 0.15) * 0.2 + u_mouse.x * 0.65 * u_pointer_active,
        1.5 + cos(u_time * 0.13) * 0.18 - u_mouse.y * 0.45 * u_pointer_active,
        2.1
      ));
      float diff1 = max(dot(nor, l1Dir), 0.0);
      vec3 h1 = normalize(l1Dir + viewDir);
      float specPow1 = (matId > 1.5 && matId < 2.5) ? 38.0 : 22.0;
      float spec1 = pow(max(dot(nor, h1), 0.0), specPow1);

      // Key light 2: Cool cyan-slate fill
      vec3 l2Dir = normalize(vec3(-1.9 - u_mouse.x * 0.4 * u_pointer_active, -0.9, 1.7));
      float diff2 = max(dot(nor, l2Dir), 0.0);
      vec3 h2 = normalize(l2Dir + viewDir);
      float spec2 = pow(max(dot(nor, h2), 0.0), 32.0);

      // Controlled Fresnel architectural edge highlight
      float fresnel = pow(1.0 - max(dot(nor, viewDir), 0.0), 3.4);
      vec3 rimCol = mix(vec3(0.36, 0.22, 0.68), vec3(0.14, 0.72, 0.82), 0.5 + 0.5 * nor.x);

      vec3 copperLight = vec3(0.84, 0.46, 0.25);
      vec3 cyanLight   = vec3(0.15, 0.72, 0.8);

      col = (baseCol * (0.24 + 0.74 * diff1) * ao)
          + copperLight * spec1 * 0.44 * ao
          + cyanLight * (diff2 * 0.28 + spec2 * 0.46) * ao
          + rimCol * fresnel * (0.62 + energy * 0.26);

      // Atmospheric depth blend
      float fog = smoothstep(2.6, 8.8, t);
      col = mix(col, bg, fog);
    }

    // Editorial readability scrims: calm left zone on desktop, lower reading zone on mobile
    float leftScrim = (1.0 - u_is_mobile) * smoothstep(0.58, 0.0, v_uv.x) * 0.44;
    float mobileScrim = u_is_mobile * smoothstep(0.85, 0.15, v_uv.y) * 0.36;
    col = mix(col, vec3(0.02, 0.044, 0.072), max(leftScrim, mobileScrim));

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface Ripple {
  x: number;
  y: number;
  startTime: number;
  strength: number;
}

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
    const uPointerActive = gl.getUniformLocation(program, "u_pointer_active");
    const uVelocity = gl.getUniformLocation(program, "u_velocity");
    const uScroll = gl.getUniformLocation(program, "u_scroll");
    const uMobile = gl.getUniformLocation(program, "u_is_mobile");
    const uRippleLocs = [
      gl.getUniformLocation(program, "u_ripples[0]"),
      gl.getUniformLocation(program, "u_ripples[1]"),
      gl.getUniformLocation(program, "u_ripples[2]"),
    ];

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetActive = 0;
    let currentActive = 0;
    let targetVelocity = 0;
    let currentVelocity = 0;
    let targetScroll = 0;
    let currentScroll = 0;
    let isMobileViewport = window.innerWidth < 768;
    let rafId = 0;
    let lastFrameTime = 0;
    const startTime = performance.now();

    const ripples: Ripple[] = [
      { x: 0, y: 0, startTime: -1, strength: 0 },
      { x: 0, y: 0, startTime: -1, strength: 0 },
      { x: 0, y: 0, startTime: -1, strength: 0 },
    ];
    let nextRippleIdx = 0;

    const toNdc = (clientX: number, clientY: number) => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      return {
        x: (clientX / w - 0.5) * 2,
        y: (0.5 - clientY / h) * 2,
      };
    };

    const clientToWorldPlane = (clientX: number, clientY: number) => {
      const ndc = toNdc(clientX, clientY);
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      const minDim = Math.min(w, h);
      const aspectX = w / minDim;
      const aspectY = h / minDim;
      const offsetX = isMobileViewport ? 0.0 : -0.42;
      const offsetY = isMobileViewport ? -0.18 : -0.02;
      const cursorUvX = ndc.x * 0.5 * aspectX + offsetX;
      const cursorUvY = ndc.y * 0.5 * aspectY + offsetY;
      return {
        x: currentX * 0.14 * currentActive + cursorUvX * 2.7,
        y: currentY * 0.11 * currentActive - currentScroll * 0.22 + cursorUvY * 2.7,
      };
    };

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      gl.uniform1f(uTime, reducedMotion ? 0.8 : elapsed);
      gl.uniform2f(uMouse, currentX, currentY);
      gl.uniform1f(uPointerActive, reducedMotion ? 0.0 : currentActive);
      gl.uniform1f(uVelocity, reducedMotion ? 0.0 : currentVelocity);
      gl.uniform1f(uScroll, currentScroll);

      for (let i = 0; i < 3; i++) {
        const r = ripples[i];
        const age = r.startTime >= 0 && !reducedMotion ? (now - r.startTime) * 0.001 : -1.0;
        const activeAge = age >= 0 && age < 2.8 ? age : -1.0;
        gl.uniform4f(uRippleLocs[i], r.x, r.y, activeAge, r.strength);
      }

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const resize = () => {
      isMobileViewport = window.innerWidth < 768;
      // Cap DPR for integrated GPUs & mobile thermal efficiency
      const dpr = isMobileViewport
        ? 1.0
        : Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uMobile, isMobileViewport ? 1.0 : 0.0);
      renderFrame(performance.now());
    };

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const ndc = toNdc(e.clientX, e.clientY);
      const dx = ndc.x - targetX;
      const dy = ndc.y - targetY;
      const speed = Math.min(1, Math.hypot(dx, dy) * 4.5);
      targetX = ndc.x;
      targetY = ndc.y;
      targetActive = e.pointerType === "touch" ? 0.8 : 1.0;
      targetVelocity = Math.max(targetVelocity, speed);
    };

    const onPointerLeave = () => {
      targetActive = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest("a, button, input, textarea, select, [role='button']")) {
        return;
      }
      const ndc = toNdc(e.clientX, e.clientY);
      targetX = ndc.x;
      targetY = ndc.y;
      targetActive = e.pointerType === "touch" ? 0.8 : 1.0;

      const worldPos = clientToWorldPlane(e.clientX, e.clientY);
      ripples[nextRippleIdx] = {
        x: worldPos.x,
        y: worldPos.y,
        startTime: performance.now(),
        strength: e.pointerType === "touch" ? 0.8 : 1.0,
      };
      nextRippleIdx = (nextRippleIdx + 1) % ripples.length;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        targetActive = 0;
      }
    };

    const tick = (now: number) => {
      if (document.visibilityState === "hidden" || reducedMotion) {
        rafId = 0;
        return;
      }

      if (now - lastFrameTime >= 16) {
        lastFrameTime = now;
        currentX += (targetX - currentX) * 0.065;
        currentY += (targetY - currentY) * 0.065;
        currentActive += (targetActive - currentActive) * 0.055;
        currentVelocity += (targetVelocity - currentVelocity) * 0.1;
        targetVelocity *= 0.85;
        currentScroll += (targetScroll - currentScroll) * 0.065;
        renderFrame(now);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion || document.visibilityState === "hidden" || rafId !== 0) {
        return;
      }
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        renderFrame(startTime);
      } else {
        startLoop();
      }
    };

    resize();
    updateScroll();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    if (reducedMotion) {
      renderFrame(startTime);
    } else {
      startLoop();
    }

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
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

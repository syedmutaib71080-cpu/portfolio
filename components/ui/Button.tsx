import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "accent" | "secondary" | "ghost";
type ButtonSize = "nav" | "hero";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-ink text-plate hover:bg-ink/90",
  accent: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary: "bg-raised text-ink hairline-border hover:bg-raised/75",
  ghost: "bg-transparent text-ink-secondary hover:bg-raised/60 hover:text-ink",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  nav: "h-9 px-4 text-[14px]",
  hero: "h-11 px-5 text-[14px]",
};

export function Button({
  variant = "primary",
  size = "hero",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-[8px] font-medium transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

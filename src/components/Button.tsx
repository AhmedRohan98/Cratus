import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-[#a84c1e] shadow-[0_10px_30px_rgba(196,92,38,0.28)]",
  secondary:
    "bg-transparent text-white border border-white/35 hover:bg-white/10",
  ghost:
    "bg-transparent text-steel border border-line hover:border-steel hover:bg-steel hover:text-white",
  light:
    "bg-surface-elevated text-steel hover:bg-mist border border-transparent",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

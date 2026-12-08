import React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "onDark" | "ghostOnDark";

export interface ButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  external?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-navy text-white border border-brand-navy hover:bg-brand-royal hover:border-brand-royal active:translate-y-px",
  secondary:
    "bg-white text-brand-navy border border-brand-navy/60 hover:border-brand-navy hover:bg-slate-100 active:translate-y-px",
  onDark:
    "bg-white text-brand-navy border border-white hover:bg-slate-100 active:translate-y-px",
  ghostOnDark:
    "bg-transparent text-white border border-white/55 hover:border-white hover:bg-white/10 active:translate-y-px",
};

export function Button({
  variant = "primary",
  external = false,
  className,
  children,
  target,
  rel,
  ...props
}: ButtonProps) {
  return (
    <a
      target={external ? target ?? "_blank" : target}
      rel={external ? rel ?? "noopener noreferrer" : rel}
      className={cn(
        "inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-md text-sm font-medium tracking-tight transition-colors duration-200",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}

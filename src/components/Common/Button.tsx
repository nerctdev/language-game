import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "normal" | "small";
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "normal",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const cls = [
    "btn",
    `btn--${variant}`,
    size === "small" ? "btn--small" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

import type { ReactNode } from "react";
import "./Container.css";

interface ContainerProps {
  children: ReactNode;
  wide?: boolean;
  centered?: boolean;
  className?: string;
}

export function Container({
  children,
  wide = false,
  centered = false,
  className = "",
}: ContainerProps) {
  const cls = [
    "container",
    wide ? "container--wide" : "",
    centered ? "container--centered" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={cls}>{children}</div>;
}

import type { ButtonHTMLAttributes } from "react";
import "./ChoiceButton.css";

interface ChoiceButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  state?: "default" | "correct" | "wrong";
}

export function ChoiceButton({
  label,
  state = "default",
  className = "",
  ...props
}: ChoiceButtonProps) {
  const cls = [
    "choice-btn",
    state === "correct" ? "choice-btn--correct" : "",
    state === "wrong" ? "choice-btn--wrong" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={cls} role="radio" aria-checked={state !== "default"} {...props}>
      {label}
    </button>
  );
}

import { useEffect } from "react";
import type { Feedback } from "../../types/game";
import "./FeedbackOverlay.css";

interface FeedbackOverlayProps {
  feedback: Feedback;
  onComplete: () => void;
  duration?: number;
}

export function FeedbackOverlay({
  feedback,
  onComplete,
  duration = 1200,
}: FeedbackOverlayProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, duration);
    return () => clearTimeout(timer);
  }, [onComplete, duration]);

  if (!feedback) return null;

  const isCorrect = feedback === "correct";

  return (
    <div
      className={`feedback-overlay feedback-overlay--${feedback}`}
      role="alert"
    >
      <div className="feedback-overlay__content">
        <span
          className={`feedback-overlay__icon feedback-overlay__icon--${feedback}`}
        >
          {isCorrect ? "✅" : "❌"}
        </span>
        <p
          className={`feedback-overlay__text feedback-overlay__text--${feedback}`}
        >
          {isCorrect ? "Correct!" : "Not quite!"}
        </p>
      </div>
    </div>
  );
}

import type { Topic, TopicProgress } from "../../types/game";
import "./TopicCard.css";

interface TopicCardProps {
  topic: Topic;
  progress?: TopicProgress;
  onClick: () => void;
}

export function TopicCard({ topic, progress, onClick }: TopicCardProps) {
  const completed = progress?.completed ?? 0;
  const total = progress?.total ?? topic.words.length;
  const accuracy = progress?.bestAccuracy ?? 0;

  const stars =
    completed > 0
      ? accuracy >= 90
        ? "⭐⭐⭐"
        : accuracy >= 70
          ? "⭐⭐"
          : "⭐"
      : "";

  return (
    <button
      className="topic-card"
      style={{ "--topic-color": topic.color } as React.CSSProperties}
      onClick={onClick}
      aria-label={`Select topic: ${topic.name}`}
    >
      <span className="topic-card__icon">{topic.icon}</span>
      <span className="topic-card__name">{topic.name}</span>
      {completed > 0 && (
        <>
          <span className="topic-card__stars">{stars}</span>
          <span className="topic-card__progress">
            {completed}/{total}
          </span>
        </>
      )}
    </button>
  );
}

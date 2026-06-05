import "./ScoreDisplay.css";

interface ScoreDisplayProps {
  score: number;
  streak: number;
  totalAnswered: number;
}

export function ScoreDisplay({ score, streak, totalAnswered }: ScoreDisplayProps) {
  return (
    <div className="score-display" aria-label="Score information">
      <div className="score-display__item">
        <span>⭐</span>
        <span className="score-display__value">{score}</span>
      </div>
      <div className="score-display__item">
        <span>📝</span>
        <span>{totalAnswered} answered</span>
      </div>
      {streak > 0 && (
        <div className="score-display__streak">
          🔥 {streak} streak
        </div>
      )}
    </div>
  );
}

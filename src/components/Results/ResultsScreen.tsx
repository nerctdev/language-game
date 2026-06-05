import { useGame } from "../../context/GameContext";
import { getTopic } from "../../data/topics";
import { Container } from "../Layout/Container";
import { Mascot } from "../Mascot/Mascot";
import { StatItem } from "./StatItem";
import { Button } from "../Common/Button";
import "./ResultsScreen.css";

export function ResultsScreen() {
  const { state, restartTopic, goToTopics, getStarRating } = useGame();

  const topic = state.currentTopic ? getTopic(state.currentTopic) : undefined;
  const accuracy =
    state.totalAnswered > 0
      ? Math.round((state.correctCount / state.totalAnswered) * 100)
      : 0;
  const stars = getStarRating(accuracy);
  const starsStr = Array(stars).fill("⭐").join("");

  return (
    <div className="results-screen">
      <Container centered>
        <Mascot mood="celebrate" size="large" />
        <h2 className="results-screen__title">
          {topic?.icon} {topic?.name} Complete!
        </h2>

        <div className="results-screen__stars">{starsStr}</div>

        <div className="results-screen__stats">
          <StatItem label="Score" value={state.score} />
          <StatItem label="Accuracy" value={`${accuracy}%`} />
          <StatItem label="Best Streak" value={state.bestStreak} />
          <StatItem label="Answered" value={`${state.correctCount}/${state.totalAnswered}`} />
        </div>

        <div className="results-screen__actions">
          <Button onClick={restartTopic} variant="primary">
            🔄 Play Again
          </Button>
          <Button onClick={goToTopics} variant="secondary">
            📚 Choose Topic
          </Button>
        </div>
      </Container>
    </div>
  );
}

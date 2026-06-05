import { useGame } from "../../context/GameContext";
import { topics } from "../../data/topics";
import { TopicCard } from "./TopicCard";
import { Mascot } from "../Mascot/Mascot";
import { Container } from "../Layout/Container";
import "./TopicSelect.css";

export function TopicSelect() {
  const { state, selectTopic } = useGame();

  return (
    <div className="topic-select">
      <Container centered>
        <Mascot mood="neutral" size="large" />
        <h2 className="topic-select__title">Pick a Topic!</h2>
        <p className="topic-select__subtitle">
          Choose a category to start learning
        </p>
      </Container>

      <div className="topic-select__grid">
        {topics.map((topic) => (
          <TopicCard
            key={topic.key}
            topic={topic}
            progress={state.topicProgress[topic.key]}
            onClick={() => selectTopic(topic.key)}
          />
        ))}
      </div>
    </div>
  );
}

import { useState, useCallback } from "react";
import { useGame } from "../../context/GameContext";
import { Container } from "../Layout/Container";
import { FlashCard } from "./FlashCard";
import { ChoiceGrid } from "./ChoiceGrid";
import { FeedbackOverlay } from "./FeedbackOverlay";
import { ProgressBar } from "./ProgressBar";
import { ScoreDisplay } from "./ScoreDisplay";
import { Mascot } from "../Mascot/Mascot";
import type { Topic } from "../../types/game";
import { getTopic } from "../../data/topics";
import "./QuizScreen.css";

export function QuizScreen() {
  const {
    state,
    currentQuestion,
    isLastQuestion,
    totalQuestions,
    answerQuestion,
    nextQuestion,
    completeTopic,
    playCorrect,
    playWrong,
    playComplete,
  } = useGame();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [startTime] = useState(Date.now());
  const [answered, setAnswered] = useState(false);

  const topic: Topic | undefined = state.currentTopic
    ? getTopic(state.currentTopic)
    : undefined;

  const handleSelect = useCallback(
    (id: string) => {
      if (answered || !currentQuestion) return;
      const timeMs = Date.now() - startTime;
      setSelectedId(id);
      setAnswered(true);

      answerQuestion(currentQuestion.word.id, id, timeMs);

      const correct = id === currentQuestion.word.id;
      if (correct) {
        playCorrect();
      } else {
        playWrong();
      }
    },
    [answered, currentQuestion, startTime, answerQuestion, playCorrect, playWrong],
  );

  const handleFeedbackComplete = useCallback(() => {
    if (isLastQuestion) {
      completeTopic();
      playComplete();
    } else {
      nextQuestion();
      setSelectedId(null);
      setAnswered(false);
    }
  }, [isLastQuestion, completeTopic, nextQuestion, playComplete]);

  if (!currentQuestion) {
    return (
      <Container centered>
        <p>No questions available.</p>
      </Container>
    );
  }

  return (
    <div className="quiz-screen">
      <Container>
        <div className="quiz-screen__header">
          <span className="quiz-screen__topic-name">
            {topic?.icon} {topic?.name}
          </span>
          <Mascot mood={state.mascotMood} size="small" />
        </div>

        <ProgressBar current={state.totalAnswered} total={totalQuestions} />
        <ScoreDisplay
          score={state.score}
          streak={state.streak}
          totalAnswered={state.totalAnswered}
        />
        <FlashCard
          foreign={currentQuestion.word.foreign}
          hint={`Difficulty: ${currentQuestion.word.difficulty}`}
        />
        <ChoiceGrid
          choices={currentQuestion.choices}
          correctId={currentQuestion.word.id}
          selectedId={selectedId}
          disabled={answered}
          onSelect={handleSelect}
        />
      </Container>

      <FeedbackOverlay
        feedback={state.feedback}
        onComplete={handleFeedbackComplete}
      />
    </div>
  );
}

import { useReducer, useCallback } from "react";
import type { GameState, GameAction, Question, Choice, TopicProgress } from "../types/game";
import { getTopic, topics } from "../data/topics";

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestions(topicKey: string): Question[] {
  const topic = getTopic(topicKey);
  if (!topic) return [];

  const otherWords = topics
    .filter((t) => t.key !== topicKey)
    .flatMap((t) => t.words);

  return topic.words.map((word) => {
    // Pick 3 distractors from other topics
    const pool = shuffleArray(otherWords).filter((w) => w.id !== word.id);
    const distractors = pool.slice(0, 3).map((w) => ({
      id: w.id,
      text: w.english,
    }));

    const correctChoice: Choice = { id: word.id, text: word.english };
    const choices = shuffleArray([correctChoice, ...distractors]);

    return { word, choices };
  });
}

export const initialState: GameState = {
  screen: "topic-select",
  currentTopic: null,
  questions: [],
  questionIndex: 0,
  answers: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  totalAnswered: 0,
  correctCount: 0,
  gameStatus: "idle",
  mascotMood: "neutral",
  feedback: null,
  topicProgress: {},
  askedWordIds: new Set(),
};

function buildInitialProgress(): Record<string, TopicProgress> {
  const progress: Record<string, TopicProgress> = {};
  for (const topic of topics) {
    progress[topic.key] = {
      completed: 0,
      total: topic.words.length,
      bestScore: 0,
      bestAccuracy: 0,
    };
  }
  return progress;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "SELECT_TOPIC": {
      const questions = buildQuestions(action.topicKey);
      const progress = buildInitialProgress();
      return {
        ...initialState,
        screen: "quiz",
        currentTopic: action.topicKey,
        questions,
        questionIndex: 0,
        gameStatus: "playing",
        topicProgress: progress,
        mascotMood: "excited",
      };
    }

    case "ANSWER_QUESTION": {
      const correct = action.wordId === action.chosenId;
      const newStreak = correct ? state.streak + 1 : 0;
      const scoreBonus = correct ? 10 + Math.min(state.streak, 10) * 2 : 0;
      const speedBonus = correct && action.timeMs < 3000 ? 5 : 0;

      return {
        ...state,
        answers: [
          ...state.answers,
          {
            wordId: action.wordId,
            chosenId: action.chosenId,
            correct,
            timeMs: action.timeMs,
          },
        ],
        score: state.score + scoreBonus + speedBonus,
        streak: newStreak,
        bestStreak: Math.max(state.bestStreak, newStreak),
        totalAnswered: state.totalAnswered + 1,
        correctCount: state.correctCount + (correct ? 1 : 0),
        feedback: correct ? "correct" : "wrong",
        mascotMood: correct ? "happy" : "sad",
      };
    }

    case "NEXT_QUESTION": {
      const nextIndex = state.questionIndex + 1;
      const isLast = nextIndex >= state.questions.length;

      if (isLast) {
        return {
          ...state,
          questionIndex: nextIndex,
          feedback: null,
          gameStatus: "complete",
          screen: "results",
          mascotMood: "celebrate",
        };
      }

      return {
        ...state,
        questionIndex: nextIndex,
        feedback: null,
        mascotMood: "neutral",
      };
    }

    case "COMPLETE_TOPIC": {
      const topicKey = state.currentTopic;
      if (!topicKey) return state;

      const accuracy =
        state.totalAnswered > 0
          ? Math.round((state.correctCount / state.totalAnswered) * 100)
          : 0;

      const existing = state.topicProgress[topicKey];
      const updatedProgress: TopicProgress = {
        ...existing,
        completed: state.totalAnswered >= existing.total ? existing.total : existing.completed,
        bestScore: Math.max(existing.bestScore, state.score),
        bestAccuracy: Math.max(existing.bestAccuracy, accuracy),
      };

      return {
        ...state,
        screen: "results",
        gameStatus: "complete",
        mascotMood: "celebrate",
        topicProgress: {
          ...state.topicProgress,
          [topicKey]: updatedProgress,
        },
      };
    }

    case "RESTART_TOPIC": {
      if (!state.currentTopic) return state;
      const questions = buildQuestions(state.currentTopic);
      return {
        ...initialState,
        screen: "quiz",
        currentTopic: state.currentTopic,
        questions,
        questionIndex: 0,
        gameStatus: "playing",
        topicProgress: state.topicProgress,
        mascotMood: "excited",
      };
    }

    case "GO_TO_TOPICS": {
      return {
        ...initialState,
        topicProgress: state.topicProgress,
      };
    }

    case "SET_MASCOT_MOOD": {
      return { ...state, mascotMood: action.mood };
    }

    case "SET_FEEDBACK": {
      return { ...state, feedback: action.feedback };
    }

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const selectTopic = useCallback((topicKey: string) => {
    dispatch({ type: "SELECT_TOPIC", topicKey });
  }, []);

  const answerQuestion = useCallback(
    (wordId: string, chosenId: string, timeMs: number) => {
      dispatch({ type: "ANSWER_QUESTION", wordId, chosenId, timeMs });
    },
    [],
  );

  const nextQuestion = useCallback(() => {
    dispatch({ type: "NEXT_QUESTION" });
  }, []);

  const completeTopic = useCallback(() => {
    dispatch({ type: "COMPLETE_TOPIC" });
  }, []);

  const restartTopic = useCallback(() => {
    dispatch({ type: "RESTART_TOPIC" });
  }, []);

  const goToTopics = useCallback(() => {
    dispatch({ type: "GO_TO_TOPICS" });
  }, []);

  const setMascotMood = useCallback(
    (mood: (typeof state)["mascotMood"]) => {
      dispatch({ type: "SET_MASCOT_MOOD", mood });
    },
    [],
  );

  const currentQuestion =
    state.questions[state.questionIndex] ?? null;
  const isLastQuestion =
    state.questionIndex >= state.questions.length - 1;
  const totalQuestions = state.questions.length;

  return {
    state,
    currentQuestion,
    isLastQuestion,
    totalQuestions,
    selectTopic,
    answerQuestion,
    nextQuestion,
    completeTopic,
    restartTopic,
    goToTopics,
    setMascotMood,
  };
}

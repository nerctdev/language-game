import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { useGameState } from "../hooks/useGameState";
import { useAudio } from "../hooks/useAudio";
import { useTheme } from "../hooks/useTheme";
import { useProgress } from "../hooks/useProgress";
import type { GameState } from "../types/game";

interface GameContextValue {
  state: GameState;
  currentQuestion: ReturnType<typeof useGameState>["currentQuestion"];
  isLastQuestion: boolean;
  totalQuestions: number;
  selectTopic: (key: string) => void;
  answerQuestion: (wordId: string, chosenId: string, timeMs: number) => void;
  nextQuestion: () => void;
  completeTopic: () => void;
  restartTopic: () => void;
  goToTopics: () => void;
  setMascotMood: (mood: GameState["mascotMood"]) => void;
  playCorrect: () => void;
  playWrong: () => void;
  playComplete: () => void;
  playClick: () => void;
  setMuted: (muted: boolean) => void;
  isMuted: () => boolean;
  theme: "light" | "dark";
  toggleTheme: () => void;
  getStarRating: (accuracy: number) => 1 | 2 | 3;
  getTopicStatus: (progress: GameState["topicProgress"][string]) => "not-started" | "in-progress" | "completed";
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const game = useGameState();
  const audio = useAudio();
  const theme = useTheme();
  const progress = useProgress();

  const value: GameContextValue = {
    ...game,
    playCorrect: audio.playCorrect,
    playWrong: audio.playWrong,
    playComplete: audio.playComplete,
    playClick: audio.playClick,
    setMuted: audio.setMuted,
    isMuted: audio.isMuted,
    theme: theme.theme,
    toggleTheme: theme.toggleTheme,
    getStarRating: progress.getStarRating,
    getTopicStatus: progress.getTopicStatus,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return ctx;
}

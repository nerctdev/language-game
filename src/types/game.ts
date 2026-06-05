export type Screen = "topic-select" | "quiz" | "results";

export type GameStatus = "idle" | "playing" | "complete";

export type MascotMood = "neutral" | "happy" | "sad" | "excited" | "celebrate";

export type Feedback = "correct" | "wrong" | null;

export type Difficulty = "easy" | "medium" | "hard";

export interface Word {
  id: string;
  foreign: string;
  english: string;
  difficulty: Difficulty;
}

export interface Topic {
  key: string;
  name: string;
  icon: string;
  color: string;
  words: Word[];
}

export interface Choice {
  id: string;
  text: string;
}

export interface Question {
  word: Word;
  choices: Choice[];
}

export interface AnswerRecord {
  wordId: string;
  chosenId: string;
  correct: boolean;
  timeMs: number;
}

export interface TopicProgress {
  completed: number;
  total: number;
  bestScore: number;
  bestAccuracy: number;
}

export interface GameState {
  screen: Screen;
  currentTopic: string | null;
  questions: Question[];
  questionIndex: number;
  answers: AnswerRecord[];
  score: number;
  streak: number;
  bestStreak: number;
  totalAnswered: number;
  correctCount: number;
  gameStatus: GameStatus;
  mascotMood: MascotMood;
  feedback: Feedback;
  topicProgress: Record<string, TopicProgress>;
  askedWordIds: Set<string>;
}

export type GameAction =
  | { type: "SELECT_TOPIC"; topicKey: string }
  | { type: "ANSWER_QUESTION"; wordId: string; chosenId: string; timeMs: number }
  | { type: "NEXT_QUESTION" }
  | { type: "COMPLETE_TOPIC" }
  | { type: "RESTART_TOPIC" }
  | { type: "GO_TO_TOPICS" }
  | { type: "SET_MASCOT_MOOD"; mood: MascotMood }
  | { type: "SET_FEEDBACK"; feedback: Feedback };

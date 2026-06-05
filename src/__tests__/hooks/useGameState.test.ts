import { describe, it, expect } from "vitest";
import { gameReducer, initialState } from "../../hooks/useGameState";
import type { GameState, Question } from "../../types/game";

function makeQuestion(wordId: string): Question {
  return {
    word: {
      id: wordId,
      foreign: "test",
      english: "test",
      difficulty: "easy",
    },
    choices: [
      { id: wordId, text: "correct" },
      { id: "dist-1", text: "wrong1" },
      { id: "dist-2", text: "wrong2" },
      { id: "dist-3", text: "wrong3" },
    ],
  };
}

describe("gameReducer", () => {
  it("returns initial state on unknown action", () => {
    const result = gameReducer(initialState, { type: "UNKNOWN" as never });
    expect(result).toBe(initialState);
  });

  describe("SELECT_TOPIC", () => {
    it("transitions to quiz screen with questions", () => {
      const state = gameReducer(initialState, { type: "SELECT_TOPIC", topicKey: "food" });
      expect(state.screen).toBe("quiz");
      expect(state.currentTopic).toBe("food");
      expect(state.gameStatus).toBe("playing");
      expect(state.questions.length).toBeGreaterThan(0);
      expect(state.mascotMood).toBe("excited");
    });

    it("creates 4-choice questions", () => {
      const state = gameReducer(initialState, { type: "SELECT_TOPIC", topicKey: "animals" });
      for (const q of state.questions) {
        expect(q.choices).toHaveLength(4);
      }
    });

    it("includes correct answer among choices", () => {
      const state = gameReducer(initialState, { type: "SELECT_TOPIC", topicKey: "colors" });
      for (const q of state.questions) {
        const hasCorrect = q.choices.some((c) => c.id === q.word.id);
        expect(hasCorrect).toBe(true);
      }
    });
  });

  describe("ANSWER_QUESTION", () => {
    function setupAnswered(
      correct: boolean,
    ): { state: GameState; question: Question } {
      const s1 = gameReducer(initialState, {
        type: "SELECT_TOPIC",
        topicKey: "food",
      });
      const question = s1.questions[0];
      const chosenId = correct ? question.word.id : "dist-1";
      const state = gameReducer(s1, {
        type: "ANSWER_QUESTION",
        wordId: question.word.id,
        chosenId,
        timeMs: 2000,
      });
      return { state, question };
    }

    it("records correct answer", () => {
      const { state } = setupAnswered(true);
      expect(state.score).toBeGreaterThan(0);
      expect(state.streak).toBe(1);
      expect(state.totalAnswered).toBe(1);
      expect(state.correctCount).toBe(1);
      expect(state.feedback).toBe("correct");
      expect(state.mascotMood).toBe("happy");
    });

    it("records wrong answer", () => {
      const { state } = setupAnswered(false);
      expect(state.score).toBe(0);
      expect(state.streak).toBe(0);
      expect(state.correctCount).toBe(0);
      expect(state.feedback).toBe("wrong");
      expect(state.mascotMood).toBe("sad");
    });

    it("gives speed bonus for fast correct answer", () => {
      const s1 = gameReducer(initialState, {
        type: "SELECT_TOPIC",
        topicKey: "food",
      });
      const question = s1.questions[0];
      const fastState = gameReducer(s1, {
        type: "ANSWER_QUESTION",
        wordId: question.word.id,
        chosenId: question.word.id,
        timeMs: 2000,
      });
      // 10 base + 0 streak bonus + 5 speed bonus
      expect(fastState.score).toBe(15);
    });

    it("does not give speed bonus for slow answer", () => {
      const s1 = gameReducer(initialState, {
        type: "SELECT_TOPIC",
        topicKey: "food",
      });
      const question = s1.questions[0];
      const slowState = gameReducer(s1, {
        type: "ANSWER_QUESTION",
        wordId: question.word.id,
        chosenId: question.word.id,
        timeMs: 4000,
      });
      expect(slowState.score).toBe(10);
    });

    it("accumulates streak bonus", () => {
      let state = gameReducer(initialState, { type: "SELECT_TOPIC", topicKey: "food" });
      // Answer 3 correct in a row
      for (let i = 0; i < 3; i++) {
        const q = state.questions[i];
        state = gameReducer(state, {
          type: "ANSWER_QUESTION",
          wordId: q.word.id,
          chosenId: q.word.id,
          timeMs: 4000,
        });
        if (i < 2) {
          state = gameReducer(state, { type: "NEXT_QUESTION" });
        }
      }
      // 3 correct = 10 + 10 + (10 + 2*2) + (10 + 4*2) = 10 + 10 + 14 + 18
      expect(state.score).toBeGreaterThanOrEqual(30);
      expect(state.streak).toBe(3);
    });
  });

  describe("NEXT_QUESTION", () => {
    it("advances to next question", () => {
      let state = gameReducer(initialState, { type: "SELECT_TOPIC", topicKey: "food" });
      const q1 = state.questions[0];
      state = gameReducer(state, {
        type: "ANSWER_QUESTION",
        wordId: q1.word.id,
        chosenId: q1.word.id,
        timeMs: 1000,
      });
      state = gameReducer(state, { type: "NEXT_QUESTION" });
      expect(state.questionIndex).toBe(1);
      expect(state.feedback).toBeNull();
      expect(state.mascotMood).toBe("neutral");
    });

    it("transitions to results on last question", () => {
      let state = gameReducer(initialState, { type: "SELECT_TOPIC", topicKey: "food" });
      const lastIdx = state.questions.length - 1;
      const lastQ = state.questions[lastIdx];
      state = { ...state, questionIndex: lastIdx };
      state = gameReducer(state, {
        type: "ANSWER_QUESTION",
        wordId: lastQ.word.id,
        chosenId: lastQ.word.id,
        timeMs: 1000,
      });
      state = gameReducer(state, { type: "NEXT_QUESTION" });
      expect(state.screen).toBe("results");
      expect(state.gameStatus).toBe("complete");
      expect(state.mascotMood).toBe("celebrate");
    });
  });

  describe("RESTART_TOPIC", () => {
    it("re-initializes game for same topic", () => {
      const s1 = gameReducer(initialState, { type: "SELECT_TOPIC", topicKey: "food" });
      const s2 = gameReducer(s1, { type: "RESTART_TOPIC" });
      expect(s2.screen).toBe("quiz");
      expect(s2.currentTopic).toBe("food");
      expect(s2.gameStatus).toBe("playing");
      expect(s2.score).toBe(0);
      expect(s2.questionIndex).toBe(0);
      expect(s2.mascotMood).toBe("excited");
    });
  });

  describe("GO_TO_TOPICS", () => {
    it("returns to topic select but preserves progress", () => {
      const s1 = gameReducer(initialState, { type: "SELECT_TOPIC", topicKey: "food" });
      const s2 = gameReducer(s1, { type: "GO_TO_TOPICS" });
      expect(s2.screen).toBe("topic-select");
      expect(s2.currentTopic).toBeNull();
      expect(s2.topicProgress).toEqual(s1.topicProgress);
    });
  });

  describe("SET_MASCOT_MOOD", () => {
    it("sets mascot mood directly", () => {
      const state = gameReducer(initialState, { type: "SET_MASCOT_MOOD", mood: "celebrate" });
      expect(state.mascotMood).toBe("celebrate");
    });
  });

  describe("SET_FEEDBACK", () => {
    it("sets feedback directly", () => {
      const state = gameReducer(initialState, { type: "SET_FEEDBACK", feedback: "correct" });
      expect(state.feedback).toBe("correct");
    });
  });
});

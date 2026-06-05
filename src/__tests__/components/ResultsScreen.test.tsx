import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ResultsScreen } from "../../components/Results/ResultsScreen";
import { GameProvider } from "../../context/GameContext";

describe("ResultsScreen", () => {
  it("renders results heading", () => {
    render(
      <GameProvider>
        <ResultsScreen />
      </GameProvider>,
    );
    expect(screen.getByText(/Complete!/)).toBeInTheDocument();
  });

  it("displays score stat item", () => {
    render(
      <GameProvider>
        <ResultsScreen />
      </GameProvider>,
    );
    expect(screen.getByText("Score")).toBeInTheDocument();
  });

  it("displays accuracy stat item", () => {
    render(
      <GameProvider>
        <ResultsScreen />
      </GameProvider>,
    );
    expect(screen.getByText(/Accuracy/)).toBeInTheDocument();
  });

  it("displays best streak stat item", () => {
    render(
      <GameProvider>
        <ResultsScreen />
      </GameProvider>,
    );
    expect(screen.getByText("Best Streak")).toBeInTheDocument();
  });

  it("has play again button", () => {
    render(
      <GameProvider>
        <ResultsScreen />
      </GameProvider>,
    );
    expect(screen.getByText(/Play Again/)).toBeInTheDocument();
  });

  it("has choose topic button", () => {
    render(
      <GameProvider>
        <ResultsScreen />
      </GameProvider>,
    );
    expect(screen.getByText(/Choose Topic/)).toBeInTheDocument();
  });
});

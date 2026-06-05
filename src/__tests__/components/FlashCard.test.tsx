import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FlashCard } from "../../components/Quiz/FlashCard";

describe("FlashCard", () => {
  it("renders foreign word", () => {
    render(<FlashCard foreign="la comida" />);
    expect(screen.getByText("la comida")).toBeInTheDocument();
  });

  it("renders hint when provided", () => {
    render(<FlashCard foreign="la comida" hint="Difficulty: easy" />);
    expect(screen.getByText("Difficulty: easy")).toBeInTheDocument();
  });

  it("renders accessibility region", () => {
    render(<FlashCard foreign="test" />);
    expect(screen.getByRole("region")).toHaveAttribute("aria-label", "Flashcard");
  });
});

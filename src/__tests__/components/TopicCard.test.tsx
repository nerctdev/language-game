import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TopicCard } from "../../components/TopicSelect/TopicCard";
import type { Topic } from "../../types/game";

const sampleTopic: Topic = {
  key: "food",
  name: "Food & Drink",
  icon: "🍕",
  color: "#ef4444",
  words: [],
};

describe("TopicCard", () => {
  it("renders topic name and icon", () => {
    render(<TopicCard topic={sampleTopic} onClick={vi.fn()} />);
    expect(screen.getByText("Food & Drink")).toBeInTheDocument();
    expect(screen.getByText("🍕")).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<TopicCard topic={sampleTopic} onClick={onClick} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders progress info when progress exists", () => {
    render(
      <TopicCard
        topic={sampleTopic}
        progress={{ completed: 10, total: 18, bestScore: 150, bestAccuracy: 83 }}
        onClick={vi.fn()}
      />,
    );
    expect(screen.getByText("10/18")).toBeInTheDocument();
  });
});

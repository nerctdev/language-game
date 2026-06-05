import { useCallback } from "react";
import type { Choice } from "../../types/game";
import { ChoiceButton } from "./ChoiceButton";
import "./ChoiceGrid.css";

interface ChoiceGridProps {
  choices: Choice[];
  correctId: string;
  selectedId: string | null;
  disabled: boolean;
  onSelect: (id: string) => void;
}

export function ChoiceGrid({
  choices,
  correctId,
  selectedId,
  disabled,
  onSelect,
}: ChoiceGridProps) {
  const getState = useCallback(
    (id: string) => {
      if (!selectedId) return "default" as const;
      if (id === correctId) return "correct" as const;
      if (id === selectedId && id !== correctId) return "wrong" as const;
      return "default" as const;
    },
    [correctId, selectedId],
  );

  return (
    <div className="choice-grid" role="radiogroup" aria-label="Answer choices">
      {choices.map((choice) => (
        <ChoiceButton
          key={choice.id}
          label={choice.text}
          state={getState(choice.id)}
          disabled={disabled}
          onClick={() => onSelect(choice.id)}
          aria-label={`Answer: ${choice.text}`}
        />
      ))}
    </div>
  );
}

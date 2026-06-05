import { useCallback } from "react";
import type { TopicProgress } from "../types/game";

export function useProgress() {
  const getStarRating = useCallback((accuracy: number): 1 | 2 | 3 => {
    if (accuracy >= 90) return 3;
    if (accuracy >= 70) return 2;
    return 1;
  }, []);

  const getTopicStatus = useCallback(
    (progress: TopicProgress): "not-started" | "in-progress" | "completed" => {
      if (progress.completed === 0) return "not-started";
      if (progress.completed >= progress.total) return "completed";
      return "in-progress";
    },
    [],
  );

  return { getStarRating, getTopicStatus };
}

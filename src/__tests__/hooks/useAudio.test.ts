import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAudio } from "../../hooks/useAudio";

describe("useAudio", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates AudioContext on first play", () => {
    const { result } = renderHook(() => useAudio());
    act(() => {
      result.current.playCorrect();
    });
    expect(window.AudioContext).toHaveBeenCalled();
  });

  it("reuses existing AudioContext", () => {
    const { result } = renderHook(() => useAudio());
    act(() => {
      result.current.playCorrect();
      result.current.playCorrect();
    });
    expect(window.AudioContext).toHaveBeenCalledTimes(1);
  });

  it("mutes and unmutes", () => {
    const { result } = renderHook(() => useAudio());
    act(() => {
      result.current.setMuted(true);
    });
    expect(result.current.isMuted()).toBe(true);

    act(() => {
      result.current.setMuted(false);
    });
    expect(result.current.isMuted()).toBe(false);
  });

  it("does not play when muted", () => {
    const { result } = renderHook(() => useAudio());
    act(() => {
      result.current.setMuted(true);
      result.current.playCorrect();
      result.current.playWrong();
      result.current.playComplete();
    });
    // AudioContext should not be created if muted
    expect(window.AudioContext).not.toHaveBeenCalled();
  });

  it("playClick plays a short tone", () => {
    const { result } = renderHook(() => useAudio());
    act(() => {
      result.current.playClick();
    });
    expect(window.AudioContext).toHaveBeenCalled();
  });
});

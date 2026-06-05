import { useCallback, useRef } from "react";

type OscillatorType = "sine" | "square" | "sawtooth" | "triangle";

function createAudioContext(): AudioContext | null {
  try {
    return new AudioContext();
  } catch {
    return null;
  }
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.15,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

export function useAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const mutedRef = useRef(false);

  const ensureContext = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = createAudioContext();
    }
    const ctx = ctxRef.current;
    if (ctx && ctx.state === "suspended") {
      ctx.resume();
    }
    return ctx;
  }, []);

  const playCorrect = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;
    playTone(ctx, 523, 0.12, "sine", 0.12);
    setTimeout(() => playTone(ctx, 659, 0.12, "sine", 0.12), 80);
    setTimeout(() => playTone(ctx, 784, 0.2, "sine", 0.12), 160);
  }, [ensureContext]);

  const playWrong = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;
    playTone(ctx, 300, 0.15, "sawtooth", 0.08);
    setTimeout(() => playTone(ctx, 200, 0.25, "sawtooth", 0.08), 120);
  }, [ensureContext]);

  const playComplete = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(ctx, freq, 0.3, "sine", 0.12), i * 120);
    });
  }, [ensureContext]);

  const playClick = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;
    playTone(ctx, 800, 0.05, "sine", 0.05);
  }, [ensureContext]);

  const setMuted = useCallback((muted: boolean) => {
    mutedRef.current = muted;
  }, []);

  const isMuted = () => mutedRef.current;

  return { playCorrect, playWrong, playComplete, playClick, setMuted, isMuted };
}

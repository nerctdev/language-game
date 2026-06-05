import type { MascotMood } from "../../types/game";
import "./Mascot.css";

interface MascotProps {
  mood?: MascotMood;
  size?: "small" | "medium" | "large";
  className?: string;
}

function MascotFace({ mood }: { mood: MascotMood }) {
  const eyes = (() => {
    switch (mood) {
      case "happy":
      case "celebrate":
        return (
          <>
            {/* Closed happy eyes */}
            <path d="M28 38 Q33 34 38 38" stroke="#292524" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M62 38 Q67 34 72 38" stroke="#292524" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case "sad":
        return (
          <>
            {/* Droopy sad eyes */}
            <ellipse cx="33" cy="40" rx="5" ry="4" fill="#292524" />
            <ellipse cx="67" cy="40" rx="5" ry="4" fill="#292524" />
            <path d="M28 36 Q33 38 38 36" stroke="#292524" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M62 36 Q67 38 72 36" stroke="#292524" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        );
      case "excited":
        return (
          <>
            {/* Wide excited eyes */}
            <circle cx="33" cy="38" r="7" fill="#292524" />
            <circle cx="33" cy="36" r="2.5" fill="white" />
            <circle cx="67" cy="38" r="7" fill="#292524" />
            <circle cx="67" cy="36" r="2.5" fill="white" />
          </>
        );
      default:
        return (
          <>
            {/* Neutral round eyes */}
            <circle cx="33" cy="40" r="5" fill="#292524" />
            <circle cx="33" cy="38.5" r="2" fill="white" />
            <circle cx="67" cy="40" r="5" fill="#292524" />
            <circle cx="67" cy="38.5" r="2" fill="white" />
          </>
        );
    }
  })();

  const mouth = (() => {
    switch (mood) {
      case "happy":
      case "excited":
        return (
          <path d="M40 55 Q50 63 60 55" stroke="#292524" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        );
      case "celebrate":
        return (
          <path d="M38 55 Q50 65 62 55" stroke="#292524" strokeWidth="2.5" fill="#fca5a5" strokeLinecap="round" />
        );
      case "sad":
        return (
          <path d="M40 58 Q50 52 60 58" stroke="#292524" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        );
      default:
        return (
          <path d="M40 55 Q50 58 60 55" stroke="#292524" strokeWidth="2" fill="none" strokeLinecap="round" />
        );
    }
  })();

  const blush = mood === "happy" || mood === "celebrate" ? (
    <>
      <circle cx="22" cy="48" r="5" fill="#fca5a5" opacity="0.5" />
      <circle cx="78" cy="48" r="5" fill="#fca5a5" opacity="0.5" />
    </>
  ) : null;

  return (
    <g>
      {eyes}
      {mouth}
      {blush}
    </g>
  );
}

export function Mascot({ mood = "neutral", size = "medium", className = "" }: MascotProps) {
  const cls = [
    "mascot",
    `mascot--${size}`,
    mood !== "neutral" ? `mascot--${mood}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} aria-label={`Mascot is feeling ${mood}`} role="img">
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        {/* Sparkles for celebrate */}
        <g className="mascot__sparkle">
          <text x="10" y="20" fontSize="12">✨</text>
        </g>
        <g className="mascot__sparkle">
          <text x="80" y="15" fontSize="10">⭐</text>
        </g>
        <g className="mascot__sparkle">
          <text x="85" y="85" fontSize="12">✨</text>
        </g>

        {/* Body */}
        <rect x="20" y="30" width="60" height="50" rx="20" fill="var(--color-primary, #f59e0b)" />

        {/* Belly */}
        <rect x="30" y="45" width="40" height="30" rx="12" fill="var(--color-primary-light, #fbbf24)" />

        {/* Face */}
        <MascotFace mood={mood} />
      </svg>
    </div>
  );
}

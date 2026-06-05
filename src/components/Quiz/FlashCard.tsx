import "./FlashCard.css";

interface FlashCardProps {
  foreign: string;
  hint?: string;
}

export function FlashCard({ foreign, hint }: FlashCardProps) {
  return (
    <div className="flashcard" role="region" aria-label="Flashcard">
      <p className="flashcard__label">What does this mean?</p>
      <p className="flashcard__word" lang="es">{foreign}</p>
      {hint && <p className="flashcard__hint">{hint}</p>}
    </div>
  );
}

import "./LoadingSpinner.css";

export function LoadingSpinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="spinner" role="status" aria-label={label}>
      <div className="spinner__dot" />
      <div className="spinner__dot" />
      <div className="spinner__dot" />
    </div>
  );
}

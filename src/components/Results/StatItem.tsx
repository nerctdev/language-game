import type { ReactNode } from "react";
import "./StatItem.css";

interface StatItemProps {
  label: string;
  value: ReactNode;
}

export function StatItem({ label, value }: StatItemProps) {
  return (
    <div className="stat-item">
      <span className="stat-item__label">{label}</span>
      <span className="stat-item__value">{value}</span>
    </div>
  );
}

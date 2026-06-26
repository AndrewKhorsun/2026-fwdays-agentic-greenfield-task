import type { CSSProperties } from "react";

export interface ScaleDotsProps {
  /** Score, 0–max; rounded to whole filled dots. */
  value?: number;
  max?: number;
  size?: number;
  gap?: number;
  style?: CSSProperties;
}

/** Five-dot score readout (filled = ink, empty = grey). value is 0–max. */
export function ScaleDots({ value = 0, max = 5, size = 10, gap = 7, style = {} }: ScaleDotsProps) {
  const filled = Math.round(value);
  return (
    <div
      role="img"
      aria-label={`${value} out of ${max}`}
      style={{ display: "flex", gap: `${gap}px`, alignItems: "center", ...style }}
    >
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          style={{
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: "var(--radius-full)",
            background: i < filled ? "var(--ink)" : "var(--dot-empty)",
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
}

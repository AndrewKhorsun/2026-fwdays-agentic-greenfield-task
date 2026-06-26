"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  /** Clickable row: lightens to #F7F6F2 on hover. */
  interactive?: boolean;
  /** Selected: 2px green border + green tint fill. */
  selected?: boolean;
  onClick?: (e: MouseEvent) => void;
  style?: CSSProperties;
}

/**
 * Surface card: white fill, hairline border, 8px radius, no shadow.
 * `interactive` adds row-hover lightening; `selected` promotes to a 2px
 * green border + tint fill.
 */
export function Card({
  children,
  interactive = false,
  selected = false,
  onClick,
  style = {},
}: CardProps) {
  const hover =
    interactive && !selected
      ? {
          onMouseEnter: (e: MouseEvent<HTMLDivElement>) => {
            e.currentTarget.style.background = "#F7F6F2";
          },
          onMouseLeave: (e: MouseEvent<HTMLDivElement>) => {
            e.currentTarget.style.background = "var(--surface)";
          },
        }
      : {};

  return (
    <div
      onClick={onClick}
      style={{
        background: selected ? "var(--green-tint-1)" : "var(--surface)",
        border: selected
          ? "2px solid var(--green)"
          : "1px solid var(--line-soft)",
        borderRadius: "var(--radius-md)",
        cursor: interactive ? "pointer" : "default",
        transition: "background var(--motion-fast) var(--ease)",
        ...style,
      }}
      {...hover}
    >
      {children}
    </div>
  );
}

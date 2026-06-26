"use client";

import type { CSSProperties } from "react";

export interface SwitchProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  style?: CSSProperties;
}

/** Compact toggle switch (34×20). Green when on. */
export function Switch({ checked = false, onChange, style = {} }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      style={{
        width: "34px",
        height: "20px",
        borderRadius: "var(--radius-pill)",
        background: checked ? "var(--green)" : "var(--line-strong)",
        cursor: "pointer",
        position: "relative",
        border: "none",
        padding: 0,
        transition: "background var(--motion-fast) var(--ease)",
        flexShrink: 0,
        ...style,
      }}
    >
      <span
        style={{
          width: "14px",
          height: "14px",
          borderRadius: "var(--radius-full)",
          background: "#fff",
          position: "absolute",
          top: "3px",
          left: checked ? "17px" : "3px",
          transition: "left var(--motion-fast) var(--ease)",
        }}
      />
    </button>
  );
}

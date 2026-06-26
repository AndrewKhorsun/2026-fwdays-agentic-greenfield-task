"use client";

import type { CSSProperties, SelectHTMLAttributes } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options?: (string | SelectOption)[];
  fill?: "white" | "paper";
  style?: CSSProperties;
}

/** Native select styled to match Input. */
export function Select({ label, options = [], fill = "white", style = {}, ...rest }: SelectProps) {
  return (
    <label style={{ display: "block" }}>
      {label && (
        <span
          style={{
            display: "block",
            fontSize: "var(--text-base)",
            color: "var(--ink-muted)",
            marginBottom: "5px",
          }}
        >
          {label}
        </span>
      )}
      <select
        style={{
          width: "100%",
          padding: "8px 10px",
          border: "1px solid var(--line-strong)",
          borderRadius: "var(--radius-md)",
          background: fill === "paper" ? "var(--paper)" : "var(--surface)",
          color: "var(--ink)",
          fontFamily: "var(--font-ui)",
          fontSize: "var(--text-body)",
          ...style,
        }}
        {...rest}
      >
        {options.map((o) => {
          const value = typeof o === "string" ? o : o.value;
          const optionLabel = typeof o === "string" ? o : o.label;
          return (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          );
        })}
      </select>
    </label>
  );
}

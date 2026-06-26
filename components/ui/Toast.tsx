import type { CSSProperties } from "react";

export interface ToastProps {
  /** When falsy, renders nothing. Caller controls the auto-dismiss timer. */
  message?: string;
  style?: CSSProperties;
}

/** Transient dark pill, bottom-right. Render only when a message is present. */
export function Toast({ message, style = {} }: ToastProps) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 3000,
        background: "var(--ink)",
        color: "var(--paper)",
        padding: "10px 16px",
        borderRadius: "var(--radius-md)",
        fontSize: "var(--text-base)",
        fontFamily: "var(--font-ui)",
        boxShadow: "var(--shadow-toast)",
        pointerEvents: "none",
        ...style,
      }}
    >
      {message}
    </div>
  );
}

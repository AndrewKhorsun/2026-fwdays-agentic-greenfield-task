"use client";

import type { MouseEvent, ReactNode } from "react";

export interface DialogProps {
  title?: string;
  children: ReactNode;
  /** Right-aligned action buttons (usually a ghost Cancel + primary confirm). */
  actions?: ReactNode;
  onClose?: () => void;
  open?: boolean;
}

/**
 * Centered modal dialog. Scrim + white card with hairline border and the
 * dialog shadow. Title, body, then right-aligned actions.
 */
export function Dialog({ title, children, actions, onClose, open = true }: DialogProps) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      role="presentation"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 900,
        background: "rgba(26,26,24,.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e: MouseEvent) => e.stopPropagation()}
        style={{
          background: "var(--surface)",
          border: "1px solid var(--line-strong)",
          borderRadius: "var(--radius-md)",
          padding: "28px 32px",
          maxWidth: "440px",
          width: "100%",
          boxShadow: "var(--shadow-dialog)",
        }}
      >
        {title && (
          <div
            style={{
              fontSize: "var(--text-md)",
              fontWeight: "var(--weight-medium)",
              marginBottom: "8px",
            }}
          >
            {title}
          </div>
        )}
        <div
          style={{
            color: "var(--ink-muted)",
            lineHeight: "var(--leading-normal)",
            marginBottom: "24px",
          }}
        >
          {children}
        </div>
        <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
          {actions}
        </div>
      </div>
    </div>
  );
}

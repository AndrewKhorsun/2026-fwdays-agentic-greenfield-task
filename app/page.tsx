"use client";

import { useState } from "react";
import {
  Button,
  Card,
  Chip,
  Dialog,
  Input,
  ProgressBar,
  ScaleDots,
  ScaleOption,
  Select,
  StatusBadge,
  Switch,
  Textarea,
  Toast,
} from "@/components/ui";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="label-eyebrow">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  const [confidential, setConfidential] = useState(true);
  const [followUp, setFollowUp] = useState(false);
  const [picked, setPicked] = useState(2);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toast, setToast] = useState("");

  function approve() {
    setDialogOpen(false);
    setToast("Report approved");
    window.setTimeout(() => setToast(""), 2200);
  }

  return (
    <main
      className="mx-auto w-full px-6 py-14 flex flex-col gap-12"
      style={{ maxWidth: "var(--content-wide)" }}
    >
      <header className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span
            style={{
              fontWeight: "var(--weight-semibold)",
              fontSize: "var(--text-md)",
              color: "var(--ink)",
            }}
          >
            Kolo360
          </span>
          <Chip>design system</Chip>
        </div>
        <h1
          style={{
            fontSize: "var(--text-lg)",
            fontWeight: "var(--weight-medium)",
            color: "var(--ink)",
          }}
        >
          A calm, editorial workspace for 360° feedback.
        </h1>
        <p style={{ color: "var(--ink-muted)", maxWidth: "var(--content-form)" }}>
          The tokens, fonts, and component primitives below are wired into this
          project. See <code style={{ fontFamily: "var(--font-mono)" }}>DESIGN.md</code> for
          the full guide and <code style={{ fontFamily: "var(--font-mono)" }}>docs/design-system</code> for
          the source-of-truth reference.
        </p>
      </header>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">New cycle</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="dashed">+ Add reviewer</Button>
          <Button variant="primary" disabled>
            Analyze
          </Button>
        </div>
      </Section>

      <Section title="Status & metadata">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status="collecting" />
          <StatusBadge status="responded" />
          <StatusBadge status="approved" />
          <StatusBadge status="declined" />
          <StatusBadge status="draft" />
          <Chip>peer review</Chip>
          <Chip mono>telegram</Chip>
          <Chip mono>R2</Chip>
        </div>
      </Section>

      <Section title="Cycle cards">
        <div className="grid gap-3 sm:grid-cols-2">
          <Card interactive style={{ padding: "16px" }}>
            <div className="flex items-center justify-between">
              <span style={{ fontWeight: "var(--weight-medium)", color: "var(--ink)" }}>
                Marina K.
              </span>
              <StatusBadge status="collecting" />
            </div>
            <p style={{ color: "var(--ink-muted)", fontSize: "var(--text-base)", margin: "8px 0 12px" }}>
              360° review · 5/6 responded · 13 days left
            </p>
            <ProgressBar value={5 / 6} />
          </Card>
          <Card selected style={{ padding: "16px" }}>
            <div className="flex items-center justify-between">
              <span style={{ fontWeight: "var(--weight-medium)", color: "var(--ink)" }}>
                Andrii P.
              </span>
              <StatusBadge status="done" />
            </div>
            <p style={{ color: "var(--ink-muted)", fontSize: "var(--text-base)", margin: "8px 0 12px" }}>
              Performance review · score 4.1 / 5
            </p>
            <ScaleDots value={4} />
          </Card>
        </div>
      </Section>

      <Section title="Form controls">
        <div
          className="grid gap-4 sm:grid-cols-2"
          style={{
            padding: "20px",
            background: "var(--surface)",
            border: "1px solid var(--line-soft)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <Input label="Subject name" placeholder="e.g. Marina K." fill="paper" />
          <Select
            label="Relation"
            fill="paper"
            options={["manager", "peer", "report", "self", "buddy"]}
          />
          <div className="sm:col-span-2">
            <Textarea
              label="Notes"
              hint="optional"
              fill="paper"
              placeholder="A concrete situation from the last few months helps most."
            />
          </div>
          <label className="flex items-center gap-3" style={{ color: "var(--ink-muted)", fontSize: "var(--text-base)" }}>
            <Switch checked={confidential} onChange={setConfidential} />
            Confidential to HR
          </label>
          <label className="flex items-center gap-3" style={{ color: "var(--ink-muted)", fontSize: "var(--text-base)" }}>
            <Switch checked={followUp} onChange={setFollowUp} />
            Ask for an example on extreme scores
          </label>
        </div>
      </Section>

      <Section title="Respondent scale">
        <div className="flex flex-col gap-2" style={{ maxWidth: "var(--content-narrow)" }}>
          {[
            { v: 1, l: "Rarely follows through on commitments" },
            { v: 2, l: "Sometimes needs reminders to deliver" },
            { v: 3, l: "Reliably delivers on what was agreed" },
            { v: 4, l: "Anticipates needs and unblocks others" },
          ].map((o) => (
            <ScaleOption
              key={o.v}
              value={o.v}
              label={o.l}
              selected={picked === o.v}
              onClick={() => setPicked(o.v)}
            />
          ))}
        </div>
      </Section>

      <Section title="The report (serif)">
        <article
          style={{
            maxWidth: "var(--content-form)",
            background: "var(--surface)",
            border: "1px solid var(--line-soft)",
            borderRadius: "var(--radius-md)",
            padding: "32px",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-serif-h)",
              color: "var(--ink)",
              marginBottom: "12px",
            }}
          >
            Growth areas
          </h3>
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-serif)",
              lineHeight: "var(--leading-relaxed)",
              color: "var(--ink)",
            }}
          >
            Marina demonstrates strong ownership in cross-team work. Reviewers
            consistently note that she unblocks others, though several suggest
            she could delegate earlier to create room for the team to grow.
          </p>
          <blockquote
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "var(--text-serif)",
              lineHeight: "var(--leading-relaxed)",
              color: "var(--ink-muted)",
              borderLeft: "2px solid var(--green)",
              paddingLeft: "16px",
              margin: "20px 0 6px",
            }}
          >
            “She picks up the hardest part herself — which is generous, but I
            learn less because of it.”
          </blockquote>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--ink-muted)" }}>
            R2 · peer
          </div>
        </article>
        <Button variant="primary" onClick={() => setDialogOpen(true)}>
          Approve report
        </Button>
      </Section>

      <Dialog
        open={dialogOpen}
        title="Approve report?"
        onClose={() => setDialogOpen(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={approve}>
              Approve report
            </Button>
          </>
        }
      >
        Approving locks the report. The raw dialogs stay private to HR.
      </Dialog>

      <Toast message={toast} />
    </main>
  );
}

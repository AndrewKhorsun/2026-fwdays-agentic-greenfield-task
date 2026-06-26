# Kolo360 — UI kit

High-fidelity recreations of all 7 Kolo360 HR screens, built from the source prototype
(`Kolo360.dc.html`). These are visual references and Starting Points for production code.

All screens link `../../styles.css` — using only design-system tokens and the three
font families (Inter, Source Serif 4, JetBrains Mono). No inline colours, no gradients,
no shadows on flat surfaces.

## Screens

| File | Screen | Description |
|---|---|---|
| `cycles.html` | Cycles list | HR home. 6-col grid, status badges, progress bars, New cycle CTA. |
| `new-cycle.html` | New cycle | Subject fields, template radio-picker, reviewer rows with web/telegram toggle, deadline. |
| `cycle-detail.html` | Cycle detail | Reviewer table: status, activity, Copy link / Remind actions; coverage bar; Analyze CTA. |
| `index.html` | Report | Signature screen: editable serif prose, scale dots, pull-quotes, calibration flags rail, sticky Approve footer. |
| `templates.html` | Templates | Two groups: locked Methodologies + editable custom templates (Edit / Clone / Archive). |
| `template-editor.html` | Template editor | Section + question accordion; expanded question shows text, type, audience, required toggle. |
| `respondent.html` | Respondent form | Mobile-first (640px). Progress bar, scale options with behavioural anchors, open textarea, back/next nav. |

## Flow

```
Cycles list → New cycle → Cycle detail → [Analyze] → Report → Approve
                                                  ↕
                            Templates ← Template editor
                                                  ↕
                                        Respondent form (separate URL)
```

The interactive prototype (`Kolo360.dc.html` in the source project) wires up all
transitions including the 3-step Analyze animation and dialog overlays.

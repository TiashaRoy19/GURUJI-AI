# GURUJI AI

A responsive Astro application derived from the supplied architecture, schema, API contract, and user flows. Interactive dashboards run as a React island, leaving room for server-rendered routes and API-backed features.

## Run locally

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:4321**. The port is intentionally fixed so another Astro project cannot be mistaken for this app. Use the role switcher in the top-right to preview Student, Faculty, College Admin, and Parent experiences.

## Included

- Four role-aware dashboards with a shared visual system
- Academic DNA, study focus, deadlines, attendance, grading, AI assessment, placement, weekly parent summaries, and alerts
- Interactive role switching, navigation, attendance slider, task completion, and action feedback
- Responsive desktop, tablet, and mobile layouts

This is a frontend product prototype with seeded demonstration data. The supplied NestJS/PostgreSQL architecture and `/api/v1` contract are the intended production backend integration points.

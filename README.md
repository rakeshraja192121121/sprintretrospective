# Sprint Retrospective

A Next.js workspace for sprint retrospectives, action tracking, PRDs and root-cause analysis.

## Getting started

Use Node.js 20 or later and npm. Install dependencies with `npm install`. Configure `MONGODBURI` in `.env.local` for the database-backed workspace, then run `npm run dev` and open http://localhost:3000.

## Retro action planner

Open the sprint retrospective board and select **Open retro action planner**. Paste one note per line, create drafts, edit the actions and owners, and mark completed items. Export the plan as Markdown. Duplicate notes are removed case-insensitively. The planner runs locally in the browser; it does not use AI or persist drafts to the board. Export before leaving the page.

## Checks

- `npm test` runs the planner unit tests.
- `npm run lint` runs ESLint.
- `npm run build` builds the application.

## Development notes

The repository includes a local logger package at `logger/`. Some application features require MongoDB and additional configuration. Do not commit environment files or generated logs.

# Nexyrium Social frontend prototype

An isolated, frontend-only React + TypeScript prototype for the agreed seven-screen product slice. All displayed organizations, work, dates, statuses and comments are fictional. Changes remain in local React state and are reset on reload.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Install and run

From this directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (the dev server binds to `127.0.0.1`). To create and preview a production build:

```sh
npm run build
npm run preview
```

## Prototype screens

- Agency overview
- Client workspace
- Monthly delivery plan
- Content calendar (month, week and list views)
- Content studio/editor with local revisions, assignment and comments
- Internal and client approval centre
- Mobile-friendly client review portal preview

The sidebar switches client workspaces. The content studio, approval centre and portal share local mock state, so editing a caption, saving a revision, adding feedback, requesting changes and approving a specific version can be followed through the interface.

## Simulation boundary

Publishing and handoff are represented as interface states only. Social account connections, notifications, analytics, search, exports and demo delivery figures are placeholders or fictional display data. There is no backend, database, authentication, API, OAuth, external notification, analytics collection or actual publishing.

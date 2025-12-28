# React Router v7 Learning App

A small, focused project to learn React Router v7 with SSR, route modules, loaders/actions, and simple auth + CRUD using a mock JSON API. Kept intentionally simple.

## Tech Stack

- React 19 + TypeScript
- React Router v7 (SSR enabled)
- Vite 7 with @react-router/dev/vite
- Tailwind CSS v4 (via plugin)
- Mock API: json-server reading from db/db.json
- Docker (Node 20 Alpine) for build/run

## Core Features

- SSR app shell with Layout, ErrorBoundary, and Meta/Links/Scripts in app/root.tsx.
- Declarative route modules in app/routes.ts using layout, index, route, and prefix.
- Auth-protected dashboard via app/layouts/AuthLayout.tsx loader and cookie sessions.
- Auth pages: Login/Register with loader/action and useFetcher().
- Items CRUD: list, detail, add, update, delete via REST to http://localhost:3000.
- Basic AuthContext (for exploration) and styled UI with Tailwind.

## Get Started

Prereqs: Node 18+ (recommended: Node 20). Optional: Bun for the mock API script, or use npx.

1. Install deps

```bash
npm i
```

2. Start the mock API (choose one)

```bash
# If you have Bun installed
npm run server

# Or with npx (no Bun needed)
npx json-server db/db.json --port 3000
```

3. Run the app in dev

```bash
npm run dev
```

Dev server: http://127.0.0.1:5173

## Build & Serve

```bash
npm run build
npm run start
```

This serves the built SSR app with @react-router/serve.

## Docker (optional)

```bash
docker build -t rr7-learn .
docker run -p 3000:3000 -p 5173:5173 rr7-learn
```

Note: The container runs the SSR server (npm run start). If you also need the mock API, run json-server outside the container or add it to the image.

## Notes

- Routes are defined in app/routes.ts; SSR is enabled in react-router.config.ts (ssr: true).
- Mock data lives in db/db.json. Update it freely while testing.
- This is a learning project — structure and code are intentionally straightforward.

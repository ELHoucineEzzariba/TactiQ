# TactiQ — Real-Time Football Intelligence

TactiQ turns live match events into a compact decision surface for coaches and analysts. The demo combines a responsive Next.js dashboard with a FastAPI REST/WebSocket service and a Python event simulator.

**Live demo:** [tactiq-2y6.pages.dev](https://tactiq-2y6.pages.dev)

## My part

A solo project, with code written with Claude. Two rules applied from the start: no invented statistics, and calculations stay separate from the interface (see `CLAUDE.md`).

## What works today

- Responsive match dashboard for mobile, tablet and desktop
- Real WebSocket connection with reconnect strategy
- Automatic demo fallback when the API is unavailable
- Animated, event-driven player and ball movement
- Full-match replay with seek, pause and 1×/2×/4× playback
- Explainable coach recommendations with evidence, confidence, impact and risk
- Drag-and-drop tactics board with formation presets and export
- Passing network with time filters and weighted relationships
- Multiple fixtures, season overview and match switching
- Coach, analyst and scout roles with permission-aware reports
- Tactical live commentary with optional text-to-speech
- Shareable dashboard views through `?view=` URL state
- Player analytics, heatmap, passing network, comparison and reports
- Accessible navigation, focus states and reduced-motion support
- FastAPI validation, actionable errors and structured responses
- Frontend unit tests and API tests

Kafka, PySpark, PostgreSQL and Redis remain an explicitly documented next-stage architecture; they are not presented as production integrations.

## Run the complete demo

### 1. API

```bash
cd apps/api
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If the API is unavailable, the interface clearly switches to its local demo stream.

### 3. Optional event simulator

```bash
python services/simulator/simulator.py
```

## Quality checks

```bash
cd apps/web
npm run typecheck
npm test
npm run build

cd ../api
pytest
```

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Browser REST endpoint |
| `NEXT_PUBLIC_WS_URL` | derived from API URL | Browser WebSocket endpoint |
| `TACTIQ_CORS_ORIGINS` | local frontend ports | Allowed browser origins |
| `LOG_LEVEL` | `INFO` | API logging level |

## Architecture

```text
Python simulator ───────────────┐
                               ├── FastAPI REST + WebSocket ── Next.js dashboard
Demo fallback in the browser ──┘

Next stage: Kafka → stream processor → PostgreSQL/Redis → insight engine
```

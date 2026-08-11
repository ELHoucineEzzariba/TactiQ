# Architecture

## Implemented demo path

```text
FastAPI REST snapshot ──────────┐
                               ├── useLiveMatch ── dashboard views
FastAPI WebSocket updates ──────┘        │
                                        └── reconnect → explicit demo fallback
```

The browser first requests a match snapshot, then subscribes to the WebSocket stream. It retries a dropped connection with exponential backoff and exposes the active source in the interface. A local demo stream keeps the portfolio demo usable when the API is offline without pretending that mocked data is live production data.

## Planned scale path

```text
Python match/event source
        ↓
Apache Kafka (`match.events`)
        ↓
PySpark stream processor
        ↓
PostgreSQL + Redis
        ↓
FastAPI REST + WebSocket
        ↓
Next.js dashboard + coach insight engine
```

Kafka, PySpark, PostgreSQL and Redis are scaffolded development infrastructure, not an implemented production pipeline yet.

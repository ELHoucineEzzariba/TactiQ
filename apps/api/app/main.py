import asyncio
import logging
import os
import random
from contextlib import asynccontextmanager
from typing import Literal

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

logger = logging.getLogger("tactiq.api")
logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))

class TeamPair(BaseModel):
    home: float
    away: float

class Match(BaseModel):
    id: str
    competition: str
    home_team: str
    away_team: str
    home_score: int
    away_score: int
    minute: int

class Insight(BaseModel):
    severity: Literal["high", "medium", "low"]
    title: str
    detail: str

MATCHES = {
    "match_001": Match(id="match_001", competition="Botola Pro", home_team="Raja Casablanca", away_team="Wydad AC", home_score=2, away_score=1, minute=78),
    "match_002": Match(id="match_002", competition="Botola Pro", home_team="FAR Rabat", away_team="Raja Casablanca", home_score=1, away_score=1, minute=90),
    "match_003": Match(id="match_003", competition="Botola Pro", home_team="Raja Casablanca", away_team="RS Berkane", home_score=0, away_score=0, minute=0),
}

def require_match(match_id: str) -> Match:
    match = MATCHES.get(match_id)
    if not match:
        raise HTTPException(status_code=404, detail=f"Match '{match_id}' was not found. Available matches: {', '.join(MATCHES)}.")
    return match

@asynccontextmanager
async def lifespan(_: FastAPI):
    logger.info("TactiQ API started")
    yield
    logger.info("TactiQ API stopped")

app = FastAPI(title="TactiQ API", version="0.2.0", lifespan=lifespan)
origins = [origin.strip() for origin in os.getenv("TACTIQ_CORS_ORIGINS", "http://localhost:3000,http://localhost:3001,http://localhost:3010,http://127.0.0.1:3000,http://127.0.0.1:3001,http://127.0.0.1:3010").split(",") if origin.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=["GET"], allow_headers=["*"])

@app.get("/health")
def health(): return {"status": "ok", "service": "tactiq-api", "version": app.version}

@app.get("/matches", response_model=list[Match])
def matches(): return list(MATCHES.values())

@app.get("/matches/{match_id}", response_model=Match)
def match(match_id: str): return require_match(match_id)

@app.get("/matches/{match_id}/stats")
def stats(match_id: str):
    match = require_match(match_id)
    if match.minute == 0:
        return {"possession": TeamPair(home=50, away=50), "xg": TeamPair(home=0, away=0), "shots": TeamPair(home=0, away=0), "passes": TeamPair(home=0, away=0), "pass_accuracy": TeamPair(home=0, away=0)}
    return {"possession": TeamPair(home=62, away=38), "xg": TeamPair(home=1.48, away=.63), "shots": TeamPair(home=14, away=6), "passes": TeamPair(home=432, away=287), "pass_accuracy": TeamPair(home=87, away=79)}

@app.get("/matches/{match_id}/insights", response_model=list[Insight])
def insights(match_id: str):
    require_match(match_id)
    return [Insight(severity="high", title="Left side under pressure", detail="68% of opponent attacks in the last 10 minutes came through this zone."), Insight(severity="medium", title="Pressing intensity is dropping", detail="Current pressing activity is 18% lower than in the first half.")]

@app.websocket("/matches/{match_id}/live")
async def live_match(websocket: WebSocket, match_id: str):
    match = MATCHES.get(match_id)
    if not match:
        await websocket.close(code=4404, reason="Match not found")
        return
    await websocket.accept()
    minute, second, home_passes, away_passes = match.minute, 0, 432, 287
    try:
        while minute < 90:
            await asyncio.sleep(1)
            second += 1
            if second >= 60: minute, second = minute + 1, 0
            home_passes += int(random.random() > .55)
            away_passes += int(random.random() > .7)
            total = max(home_passes + away_passes, 1)
            possession_home = round(home_passes / total * 100, 1)
            await websocket.send_json({"type": "stats_update", "match_id": match_id, "clock": {"minute": minute, "second": second}, "passes": {"home": home_passes, "away": away_passes}, "possession": {"home": possession_home, "away": round(100-possession_home, 1)}})
    except WebSocketDisconnect:
        logger.info("Live client disconnected from %s", match_id)
    except Exception:
        logger.exception("Unexpected WebSocket failure for %s", match_id)
        await websocket.close(code=1011)

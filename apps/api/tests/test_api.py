from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_match_stats_are_balanced():
    response = client.get("/matches/match_001/stats")
    assert response.status_code == 200
    possession = response.json()["possession"]
    assert possession["home"] + possession["away"] == 100

def test_all_portfolio_matches_are_available():
    response = client.get("/matches")
    assert response.status_code == 200
    assert len(response.json()) == 3

def test_unknown_match_returns_actionable_404():
    response = client.get("/matches/unknown")
    assert response.status_code == 404
    assert "match_001" in response.json()["detail"]

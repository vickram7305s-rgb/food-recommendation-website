import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_mood_analysis():
    response = client.post("/api/v1/mood/analyze", json={"input": "I had a long stressful day at work"})
    assert response.status_code == 200
    data = response.json()
    assert data["primary_mood"] == "stressed"
    assert data["confidence"] >= 0.70

def test_get_foods():
    response = client.get("/api/v1/foods")
    assert response.status_code == 200
    data = response.json()
    assert len(data["foods"]) > 0

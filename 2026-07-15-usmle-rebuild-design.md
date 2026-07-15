from fastapi.testclient import TestClient

from app.main import app


def test_status_reports_provider_without_exposing_secret(monkeypatch):
    monkeypatch.setenv("GEMINI_API_KEY", "do-not-leak")
    client = TestClient(app)

    response = client.get("/api/status")

    assert response.status_code == 200
    assert response.json()["provider"] == "google-gemini"
    assert "do-not-leak" not in response.text

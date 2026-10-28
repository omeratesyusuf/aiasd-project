from fastapi.testclient import TestClient

from server.main import app

client = TestClient(app)


def test_TC_002_01_sports_requires_login():
    response = client.get("/sports")
    assert response.status_code == 401

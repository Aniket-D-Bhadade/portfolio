from fastapi.testclient import TestClient

from app import main

client = TestClient(main.app)
GOOD = {"name": "A", "email": "a@example.com", "message": "Hello there, challenge."}


def test_content_and_projects():
    assert [p["slug"] for p in client.get("/api/content").json()["projects"]] == ["deepscan", "ecowatch", "vsr"]
    assert client.get("/api/projects/deepscan").json()["title"] == "DeepScan"
    assert client.get("/api/projects/nope").status_code == 404


def test_contact(tmp_path, monkeypatch):
    out = tmp_path / "m.jsonl"
    monkeypatch.setattr(main, "MESSAGES_FILE", out)
    main._hits.clear()
    assert client.post("/api/contact", json={**GOOD, "email": "bad"}).status_code == 422
    assert client.post("/api/contact", json={**GOOD, "website": "spam"}).status_code == 201
    assert not out.exists()
    for _ in range(main.LIMIT):
        assert client.post("/api/contact", json=GOOD).status_code == 201
    assert client.post("/api/contact", json=GOOD).status_code == 429
    assert len(out.read_text().splitlines()) == main.LIMIT

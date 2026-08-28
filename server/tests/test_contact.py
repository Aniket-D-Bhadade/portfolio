import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_check():
    """Verify health endpoint returns 200 and expected payload."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "service" in data


def test_security_headers_present():
    """Verify security headers middleware attaches proper headers."""
    response = client.get("/health")
    assert response.headers.get("X-Content-Type-Options") == "nosniff"
    assert response.headers.get("X-Frame-Options") == "DENY"


def test_contact_form_valid_submission():
    """Verify valid contact form submission succeeds."""
    payload = {
        "name": "Jane Doe",
        "email": "jane@example.com",
        "subject": "Collaboration Inquiry",
        "message": "Hello Aniket, I would like to discuss building a project with you."
    }
    response = client.post("/api/v1/contact", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "received successfully" in data["message"]
    assert "timestamp" in data


def test_contact_form_invalid_email():
    """Verify invalid email triggers 422 Unprocessable Entity."""
    payload = {
        "name": "Jane Doe",
        "email": "not-a-valid-email",
        "subject": "Collaboration Inquiry",
        "message": "Hello Aniket, test message."
    }
    response = client.post("/api/v1/contact", json=payload)
    assert response.status_code == 422


def test_contact_form_missing_required_fields():
    """Verify missing required fields trigger validation error."""
    payload = {
        "name": "Jane Doe"
    }
    response = client.post("/api/v1/contact", json=payload)
    assert response.status_code == 422


def test_contact_form_honeypot_detection():
    """Verify honeypot silently drops spam without error."""
    payload = {
        "name": "Bot Sender",
        "email": "bot@spammer.com",
        "subject": "Buy crypto now",
        "message": "Spam payload with automated link",
        "website_url_hp": "http://spambot.com"
    }
    response = client.post("/api/v1/contact", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "queued" in data["message"]


def test_projects_endpoint():
    """Verify projects endpoint returns list of projects."""
    response = client.get("/api/v1/projects")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["count"] > 0
    assert len(data["projects"]) > 0


def test_blog_endpoint():
    """Verify blog endpoint returns list of articles."""
    response = client.get("/api/v1/blog")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["count"] > 0
    assert len(data["posts"]) > 0

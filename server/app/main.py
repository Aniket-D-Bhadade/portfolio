"""Portfolio API: serves the site content and receives contact messages."""
import json
import os
import time
from collections import defaultdict, deque
from datetime import datetime, timezone
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, EmailStr, Field

ROOT = Path(__file__).resolve().parent.parent
CONTENT_FILE = ROOT / "data" / "content.json"
MESSAGES_FILE = Path(os.getenv("MESSAGES_FILE", ROOT / "data" / "messages.jsonl"))
CLIENT_DIST = ROOT.parent / "client" / "dist"
ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
LIMIT, WINDOW = 5, 600  # messages per IP per 10 minutes

app = FastAPI(title="Aniket portfolio API")
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS, allow_methods=["GET", "POST"], allow_headers=["*"])
_hits: dict[str, deque] = defaultdict(deque)


class Message(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    email: EmailStr
    message: str = Field(min_length=10, max_length=4000)
    website: str = ""  # honeypot: humans never see or fill this


def load_content() -> dict:
    # Read on every request so edits to content.json show up on refresh.
    return json.loads(CONTENT_FILE.read_text(encoding="utf-8"))


@app.get("/api/health")
def health():
    return {"ok": True}


@app.get("/api/content")
def content():
    return load_content()


@app.get("/api/projects/{slug}")
def project(slug: str):
    for item in load_content()["projects"]:
        if item["slug"] == slug:
            return item
    raise HTTPException(404, "Project not found")


@app.post("/api/contact", status_code=201)
def contact(msg: Message, request: Request):
    if msg.website:
        return {"ok": True}
    ip = request.client.host if request.client else "unknown"
    now, hits = time.monotonic(), _hits[ip]
    while hits and now - hits[0] > WINDOW:
        hits.popleft()
    if len(hits) >= LIMIT:
        raise HTTPException(429, "Too many messages. Try again in a few minutes.")
    hits.append(now)
    record = {"at": datetime.now(timezone.utc).isoformat(), **msg.model_dump(exclude={"website"})}
    with MESSAGES_FILE.open("a", encoding="utf-8") as f:
        f.write(json.dumps(record) + "\n")
    return {"ok": True}


# Production: after `pnpm build`, this server also serves the React app.
if CLIENT_DIST.is_dir():
    @app.get("/{path:path}", include_in_schema=False)
    def spa(path: str):
        if path.startswith("api/"):
            raise HTTPException(404)
        target = (CLIENT_DIST / path).resolve()
        if target.is_file() and target.is_relative_to(CLIENT_DIST.resolve()):
            return FileResponse(target)
        return FileResponse(CLIENT_DIST / "index.html")

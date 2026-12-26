# Aniket portfolio: a developer story you read like a manga

`client/` React + TypeScript (Vite). `server/` FastAPI.

## Run it (two terminals)

    cd server
    python -m venv .venv
    source .venv/bin/activate        # Windows: .venv\Scripts\activate
    pip install -r requirements-dev.txt
    uvicorn app.main:app --reload    # http://localhost:8000

    cd client
    pnpm install                     # npm install also works
    pnpm dev                         # http://localhost:5173

## One-server production

Run `pnpm build` in `client/`, then start uvicorn. It serves the site and the API together.

## Make it yours

- All text, links and projects: `server/data/content.json`. Replace every `[bracketed]` item. Empty links stay hidden.
- Hero portrait: put an image you have rights to in `client/public/`, then set `"heroImage": "/hero.webp"`.
- Resume: put `resume.pdf` in `client/public/`, then set `"resume": "/resume.pdf"`.
- Contact messages are saved to `server/data/messages.jsonl`. They are not emailed.
- Tests: `cd server && pytest`.

## Reading order

Cover, About, Profile, Skills, Projects, Journey, Contact. Each is a manga-style page with panels that
appear in reading order (left to right). Jumping between chapters or opening a project turns the page.
Arrow keys turn pages too. "Reduce motion" (also automatic with the system setting) turns motion off.

All artwork is drawn in code and is original.


done ....

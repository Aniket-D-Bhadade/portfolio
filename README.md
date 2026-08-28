# System 7 Retro Mac OSX Portfolio & FastAPI Service

A high-contrast, black-and-white personal portfolio website inspired by classic Apple Macintosh System 7 / early Mac OS interfaces, paired with a production-ready, secure FastAPI backend.

![Retro Mac OS Theme](https://img.shields.io/badge/Theme-Retro%20Mac%20OS-black?style=flat-square)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-black?style=flat-square)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-black?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-black?style=flat-square)

---

## 🖥️ Design Philosophy & Aesthetics

- **Monochrome & High Contrast**: Pure black (`#000000`), pure white (`#FFFFFF`), vintage light-gray surfaces (`#F4F4F0`), and classic halftone stippled textures.
- **Window Chrome Cards**: Every content module and section is encapsulated inside an authentic retro OS window container featuring dual control dots `(○ ○)`, titlebar horizontal striping, and filename labels (e.g. `2024-08-project.html`, `send-transmission.eml`).
- **Tactile Typography**: Bold geometric display headings (`Space Grotesk`), legible body type (`Inter`), and monospace system data labels (`JetBrains Mono`).
- **Snappy Micro-interactions**: Zero heavy motion libraries or scroll-jacking. Clean, instantaneous 150ms hover inversions (`bg-black text-white`) and bordered buttons.
- **Custom Retro Iconography**: Pure, lightweight SVG icons modeled after Susan Kare's classic Macintosh iconography (Finder Mac, floppy disks, folders, terminals, baud communication arrows).

---

## 📁 Repository Structure

```
Portfolio/
├── client/                     # React Frontend (Vite)
│   ├── public/                 # Static assets & icons
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Navbar, Footer, WindowCard
│   │   │   ├── sections/       # Hero, QuickLinks, Projects, About, Blog, Contact
│   │   │   └── ui/             # Button, Badge, Input, TextArea, Loader, Modal, Toast, Icons
│   │   ├── data/               # Project showcases, blog essays, skills inventory
│   │   ├── hooks/              # useContactForm hook
│   │   ├── pages/              # Home landing page, Project & Blog modal readers
│   │   ├── services/           # API client layer for backend endpoints
│   │   ├── styles/             # theme.css design tokens & global.css
│   │   ├── utils/              # Form & email validation helpers
│   │   ├── App.jsx             # Main app assembly
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # FastAPI Backend
│   ├── app/
│   │   ├── api/v1/             # Endpoints: /contact, /projects, /blog
│   │   ├── core/               # config.py (Pydantic Settings), security.py, logging.py
│   │   ├── schemas/            # Pydantic models (Contact, Project, Blog)
│   │   ├── services/           # email_service.py (SMTP/Async), spam_filter.py
│   │   ├── utils/              # Input sanitization & HTML stripping
│   │   └── main.py             # FastAPI entry point, CORS & middleware
│   ├── tests/                  # Pytest automated test suite
│   ├── .env.example
│   ├── Dockerfile
│   └── requirements.txt
│
└── README.md
```

---

## ⚡ Quickstart Guide

### 1. Backend Setup (FastAPI)

```bash
# Navigate to backend directory
cd server

# Activate existing virtual environment (or create with: python3 -m venv venv)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env

# Start FastAPI development server
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

> **Note on Email in Development**: When `DEV_MODE_LOG_EMAIL_ONLY=True` (the default in `.env`), form submissions are logged cleanly to the console in an ASCII retro Mac box without requiring an active SMTP server.

### 2. Frontend Setup (React + Vite)

```bash
# Navigate to client directory (in a separate terminal)
cd client

# Install dependencies (if needed)
npm install

# Configure environment variables
cp .env.example .env

# Start Vite dev server
npm run dev
```

Visit **`http://localhost:5173`** in your browser.

---

## 🛡️ Security & Spam Defense

1. **Sliding Window Rate Limiting**: In-memory IP rate limiter restricts submissions per client IP (default: 15 req/min) to eliminate burst spam.
2. **Hidden Honeypot Field**: Automated web crawlers fill out the invisible `website_url_hp` field, allowing the server to silently drop bot traffic without annoying human visitors with CAPTCHAs.
3. **Strict Input Sanitization**: All inbound contact strings are stripped of HTML/script injection tags before email generation.
4. **Security Headers**: Middleware enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection`, and `Referrer-Policy`.
5. **Restricted CORS**: Cross-Origin requests are explicitly limited to configured production and development domains.

---

## 📡 API Endpoints

| Method | Route | Description |
|---|---|---|
| `GET` | `/health` | Service health status |
| `POST` | `/api/v1/contact` | Validate and dispatch contact transmission email |
| `GET` | `/api/v1/projects` | Query portfolio projects with optional category filter |
| `GET` | `/api/v1/projects/{slug}` | Query single project details |
| `GET` | `/api/v1/blog` | Query blog essays with optional tag filter |
| `GET` | `/api/v1/blog/{slug}` | Query single blog post details |

Interactive OpenAPI documentation is available at **`http://localhost:8000/docs`** when `DEBUG=True`.

---

## 🧪 Testing

Run the automated backend test suite:

```bash
cd server
source venv/bin/activate
pytest tests/
```

---

## 🚀 Deployment

- **Frontend**: Deploy the `client/` directory to **Vercel**, **Netlify**, or **Cloudflare Pages** (`npm run build`). Set `VITE_API_BASE_URL` in your deployment environment settings.
- **Backend**: Deploy the `server/` directory using the included `Dockerfile` to **Render**, **Railway**, **Fly.io**, or any standard Docker VPS.

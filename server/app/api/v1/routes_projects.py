from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query, status
from app.schemas.project import ProjectItem, ProjectListResponse

router = APIRouter(prefix="/projects", tags=["Projects"])

SAMPLE_PROJECTS: List[ProjectItem] = [
    ProjectItem(
        id="proj-01",
        slug="omnivault-engine",
        filename="2024-08-08-omnivault.html",
        title="OmniVault Storage & Crypto Engine",
        category="Full Stack",
        excerpt="High-throughput distributed object storage with zero-knowledge encryption and instant query indexing.",
        description="A resilient distributed blob store built for zero-trust environments. Features client-side AES-256-GCM chunking, automated data parity reconstruction, and a sub-millisecond metadata cache backed by Redis and PostgreSQL.",
        image="/assets/projects/project1.png",
        tags=["FastAPI", "React", "PostgreSQL", "Docker", "Cryptography"],
        live_url="https://github.com/aniket/omnivault",
        github_url="https://github.com/aniket/omnivault",
        featured=True,
        completed_date="2024-08",
        highlights=[
            "Processes over 12,000 requests/sec with asynchronous worker pools",
            "Zero-trust end-to-end encryption pipeline with tamper detection",
            "Complete retro terminal UI dashboard with real-time health metrics"
        ]
    ),
    ProjectItem(
        id="proj-02",
        slug="retro-mac-portfolio",
        filename="2024-08-08-project.html",
        title="System 7 Retro Portfolio OS",
        category="Frontend / UI",
        excerpt="Classic Apple Macintosh OS inspired portfolio architecture featuring window chrome cards and high contrast typography.",
        description="A bespoke personal website built with component-driven React architecture and a secure FastAPI backend. Implements retro Mac desktop motifs, custom SVG iconography, and strict responsive grid alignment.",
        image="/assets/projects/project2.png",
        tags=["React", "FastAPI", "Vite", "CSS Tokens", "Pydantic"],
        live_url="https://aniket-portfolio.dev",
        github_url="https://github.com/aniket/portfolio",
        featured=True,
        completed_date="2024-08",
        highlights=[
            "Pure black-and-white minimalist design with custom halftone patterns",
            "Secure email dispatch engine with honeypot spam protection",
            "Lighthouse 100/100 performance, accessibility, and SEO scores"
        ]
    ),
    ProjectItem(
        id="proj-03",
        slug="hyperflow-workflow-orchestrator",
        filename="2024-07-22-hyperflow.html",
        title="HyperFlow Async Pipeline",
        category="Backend Systems",
        excerpt="Low-latency DAG workflow orchestrator for microservices and data pipelines with real-time telemetry.",
        description="Designed to coordinate asynchronous event pipelines across distributed clusters. Provides visual DAG composition, automatic retry backoffs, dead-letter recovery queues, and Prometheus telemetry integration.",
        image="/assets/projects/project3.png",
        tags=["Python", "AsyncIO", "FastAPI", "Redis Streams", "Prometheus"],
        live_url="https://github.com/aniket/hyperflow",
        github_url="https://github.com/aniket/hyperflow",
        featured=True,
        completed_date="2024-07",
        highlights=[
            "Supports 500+ parallel async tasks with sub-10ms latency overhead",
            "Visual step-by-step debugger with state snapshot playback",
            "Zero external broker dependencies for self-contained clusters"
        ]
    ),
    ProjectItem(
        id="proj-04",
        slug="pixel-art-cad-studio",
        filename="2024-06-15-pixelstudio.html",
        title="VectorRaster CAD Studio",
        category="Creative Tools",
        excerpt="Browser-based 1-bit monochrome vector drafting and pixel art composition canvas with SVG exports.",
        description="An in-browser design suite tailored for monochrome graphic assets and retro bitmap typesetting. Supports layered bezier paths, custom bitmap pattern brushes, and instant SVG/EPS export.",
        image="/assets/projects/project4.png",
        tags=["React", "HTML5 Canvas", "WebAssembly", "TypeScript"],
        live_url="https://github.com/aniket/vectorraster",
        github_url="https://github.com/aniket/vectorraster",
        featured=False,
        completed_date="2024-06",
        highlights=[
            "Real-time 60fps canvas manipulation with WebAssembly acceleration",
            "Custom 1-bit dither algorithm generators (Floyd-Steinberg, Bayer)",
            "Export presets for vintage display hardware and e-ink panels"
        ]
    )
]


@router.get("", response_model=ProjectListResponse, summary="List all projects")
def get_projects(
    category: Optional[str] = Query(None, description="Filter by category"),
    featured_only: bool = Query(False, description="Filter featured projects")
):
    filtered = SAMPLE_PROJECTS
    if category:
        filtered = [p for p in filtered if p.category.lower() == category.lower()]
    if featured_only:
        filtered = [p for p in filtered if p.featured]

    return ProjectListResponse(
        success=True,
        count=len(filtered),
        projects=filtered
    )


@router.get("/{slug}", response_model=ProjectItem, summary="Get project by slug")
def get_project_by_slug(slug: str):
    for proj in SAMPLE_PROJECTS:
        if proj.slug == slug or proj.id == slug:
            return proj
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")

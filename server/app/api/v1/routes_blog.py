from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query, status
from app.schemas.blog import BlogPost, BlogListResponse

router = APIRouter(prefix="/blog", tags=["Blog"])

SAMPLE_POSTS: List[BlogPost] = [
    BlogPost(
        id="post-01",
        slug="modern-retro-web-design-principles",
        filename="2024-08-07-blog.pdf",
        title="Engineering Tactility: Designing Modern Web UIs with Retro Mac Aesthetics",
        excerpt="Why the high-contrast monochrome constraints of early GUI systems create stronger visual hierarchy and sharper digital ergonomics.",
        content="""## The Power of Constraint in Digital Design

Modern web interfaces frequently drown user attention in gradient blurs, heavy motion, and saturated palettes. By returning to the foundational ethos of early personal computing—specifically the Susan Kare and Macintosh System 1–7 era—we rediscover the power of intentional contrast and tactile window chrome.

### 1. Spatial Windows and Digital Tangibility
When user interface cards mimic desktop windows with title bars and distinct double-ring window widgets, cognitive load decreases. The user intuitively grasps containment, hierarchy, and affordance.

### 2. High Contrast and Accessibility
Pure monochrome (`#000000` on `#FFFFFF` / `#F4F4F0`) achieves maximum luminance contrast, ensuring readability in all lighting conditions and effortlessly satisfying WCAG AAA standards.

### 3. Performance as a Design Feature
Stripping away heavy 3D rendering engines and decorative animation libraries drops the bundle footprint dramatically. What remains is lightning-fast HMR, sub-100ms first contentful paint, and buttery smooth responsive reflows.""",
        cover_image="/assets/blog/blog1.png",
        published_date="2024-08-07",
        reading_time="4 min read",
        tags=["Design Systems", "UI/UX", "Retro", "Architecture"],
        author="Aniket"
    ),
    BlogPost(
        id="post-02",
        slug="building-resilient-fastapi-services",
        filename="2024-08-06-blog.pdf",
        title="Hardening FastAPI Endpoints for Production: Rate Limiting and Spam Defense",
        excerpt="A deep dive into layered backend security, asynchronous email workers, and bot mitigation strategies for public APIs.",
        content="""## Building Resilient Public Endpoints

Public contact and registration endpoints are the most frequent targets of automated credential testing, spam scrapers, and denial-of-service attempts. Here is how we construct layered defense mechanisms in FastAPI.

### 1. Sliding Window In-Memory Rate Limiting
Instead of naive fixed-window counters that can be overwhelmed at window boundaries, a sliding window maintains timestamp histories per client IP, preventing burst flooding while preserving legitimate bursts.

### 2. The Honeypot Strategy
Bots crawl forms by inspecting the DOM and aggressively filling all `<input>` elements. By creating a hidden input (`website_url_hp`) with styling that human users never interact with, we can identify automated bots without degrading user experience with frustrating CAPTCHAs.

### 3. Asynchronous SMTP Offloading
SMTP handshakes can take hundreds of milliseconds. By executing mail delivery asynchronously or delegating to thread workers via `asyncio.to_thread`, we ensure the HTTP worker threads remain completely unblocked.""",
        cover_image="/assets/blog/blog2.png",
        published_date="2024-08-06",
        reading_time="6 min read",
        tags=["FastAPI", "Python", "Security", "Backend"],
        author="Aniket"
    ),
    BlogPost(
        id="post-03",
        slug="component-driven-react-tokens",
        filename="2024-07-28-blog.pdf",
        title="Zero-Dependency Design Tokens with CSS Custom Properties in Vite + React",
        excerpt="How to build a modular token system that keeps your codebase clean, flexible, and completely free of component library bloat.",
        content="""## Minimalist Design Systems

Heavy component libraries often lock applications into rigid layout assumptions. By building a pure design token system with CSS custom properties and atomic React components, you retain complete visual freedom.

### Token Layers
- **Primitive Tokens**: Base values for colors, font families, and line heights.
- **Semantic Tokens**: Context-specific variables like `--surface-card`, `--border-contrast`, and `--action-hover`.
- **Component Atoms**: Tiny, composable building blocks like `WindowCard`, `Button`, and `Badge` that consume semantic tokens directly.""",
        cover_image="/assets/blog/blog3.png",
        published_date="2024-07-28",
        reading_time="5 min read",
        tags=["React", "CSS", "Frontend", "Vite"],
        author="Aniket"
    )
]


@router.get("", response_model=BlogListResponse, summary="List all blog posts")
def get_blog_posts(
    tag: Optional[str] = Query(None, description="Filter by tag")
):
    filtered = SAMPLE_POSTS
    if tag:
        filtered = [p for p in filtered if tag.lower() in [t.lower() for t in p.tags]]
    return BlogListResponse(
        success=True,
        count=len(filtered),
        posts=filtered
    )


@router.get("/{slug}", response_model=BlogPost, summary="Get blog post by slug")
def get_blog_post_by_slug(slug: str):
    for post in SAMPLE_POSTS:
        if post.slug == slug or post.id == slug:
            return post
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Blog post not found")

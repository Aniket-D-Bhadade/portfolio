from typing import List, Optional
from pydantic import BaseModel


class ProjectItem(BaseModel):
    id: str
    slug: str
    filename: str  # e.g., '2024-08-project.html'
    title: str
    category: str
    excerpt: str
    description: str
    image: str
    tags: List[str]
    live_url: Optional[str] = None
    github_url: Optional[str] = None
    featured: bool = True
    completed_date: str
    highlights: Optional[List[str]] = None


class ProjectListResponse(BaseModel):
    success: bool
    count: int
    projects: List[ProjectItem]

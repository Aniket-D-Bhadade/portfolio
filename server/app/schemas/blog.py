from typing import List, Optional
from pydantic import BaseModel


class BlogPost(BaseModel):
    id: str
    slug: str
    filename: str  # e.g., '2024-08-07-blog.pdf'
    title: str
    excerpt: str
    content: str
    cover_image: str
    published_date: str
    reading_time: str
    tags: List[str]
    author: str = "Aniket"


class BlogListResponse(BaseModel):
    success: bool
    count: int
    posts: List[BlogPost]

from typing import Optional
from pydantic import BaseModel, EmailStr, Field, field_validator


class ContactFormRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, description="Sender's full name")
    email: EmailStr = Field(..., description="Sender's valid email address")
    subject: str = Field(..., min_length=3, max_length=150, description="Message subject line")
    message: str = Field(..., min_length=10, max_length=5000, description="Message body content")
    
    # Honeypot field - bots will fill this in, human users will not see it
    website_url_hp: Optional[str] = Field(default=None, description="Honeypot field for bot detection")

    @field_validator("name", "subject", "message")
    @classmethod
    def strip_and_check_non_empty(cls, v: str) -> str:
        trimmed = v.strip()
        if not trimmed:
            raise ValueError("Field cannot be empty or contain only whitespace.")
        return trimmed


class ContactFormResponse(BaseModel):
    success: bool
    message: str
    timestamp: str

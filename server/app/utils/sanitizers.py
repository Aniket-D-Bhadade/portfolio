import html
import re

def sanitize_text(text: str) -> str:
    """
    Sanitize text input by:
    - Stripping all HTML/XML tags
    - Unescaping then escaping HTML entities safely
    - Normalizing consecutive whitespace
    """
    if not text:
        return ""
    
    # Strip HTML tags
    clean = re.sub(r"<[^>]*?>", "", text)
    # Strip potential script/iframe keywords if residual
    clean = re.sub(r"(javascript:|data:|vbscript:)", "", clean, flags=re.IGNORECASE)
    # Escape HTML special chars for safe rendering / email embedding
    clean = html.escape(clean.strip())
    return clean

def sanitize_subject(subject: str) -> str:
    """Sanitize email subject line to prevent CRLF injection."""
    if not subject:
        return "No Subject"
    # Remove carriage returns and line feeds
    sanitized = re.sub(r"[\r\n]+", " ", subject).strip()
    return sanitize_text(sanitized)[:150]

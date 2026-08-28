import re
from typing import Optional
from app.core.logging import logger

class SpamFilter:
    """Spam detection heuristics and honeypot validation."""

    # Common spam triggers in contact form bots
    SPAM_PATTERNS = [
        r"(?i)\b(viagra|cialis|casino|crypto\s*airdrop|poker|seo\s*backlinks)\b",
        r"(?i)\[url=http",
        r"(?i)href=[\"']http",
    ]

    @classmethod
    def is_spam(cls, honeypot_value: Optional[str], name: str, subject: str, message: str) -> bool:
        # 1. Honeypot check: Bots fill hidden inputs
        if honeypot_value and honeypot_value.strip():
            logger.warning(f"Spam detected: Honeypot field was populated with '{honeypot_value}'")
            return True

        # 2. Check for typical spam patterns
        combined_text = f"{name} {subject} {message}"
        for pattern in cls.SPAM_PATTERNS:
            if re.search(pattern, combined_text):
                logger.warning(f"Spam detected: Pattern match '{pattern}'")
                return True

        # 3. Excessive URLs check
        url_count = len(re.findall(r"https?://", combined_text))
        if url_count > 3:
            logger.warning(f"Spam detected: Excessive URL count ({url_count})")
            return True

        return False

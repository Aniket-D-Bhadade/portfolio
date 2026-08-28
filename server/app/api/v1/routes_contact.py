from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, Request, status
from app.core.config import settings
from app.core.logging import logger
from app.core.security import RateLimiter
from app.schemas.contact import ContactFormRequest, ContactFormResponse
from app.services.email_service import EmailService
from app.services.spam_filter import SpamFilter
from app.utils.sanitizers import sanitize_subject, sanitize_text

router = APIRouter(prefix="/contact", tags=["Contact"])
limiter = RateLimiter(requests_per_minute=settings.RATE_LIMIT_PER_MINUTE)


@router.post(
    "",
    response_model=ContactFormResponse,
    status_code=status.HTTP_200_OK,
    summary="Submit contact form and dispatch email",
    description="Validates incoming contact payload, enforces rate limiting and honeypot spam protection, sanitizes inputs, and sends notification email."
)
async def submit_contact_form(
    payload: ContactFormRequest,
    request: Request
):
    # 1. Enforce sliding window rate limit
    limiter.check(request)

    # 2. Check honeypot and spam heuristics
    if SpamFilter.is_spam(
        honeypot_value=payload.website_url_hp,
        name=payload.name,
        subject=payload.subject,
        message=payload.message
    ):
        # Return synthetic 200 to confuse bots and prevent retries
        logger.info("Silently dropping spam message.")
        return ContactFormResponse(
            success=True,
            message="Your transmission has been queued.",
            timestamp=datetime.utcnow().isoformat()
        )

    # 3. Sanitize inputs
    clean_name = sanitize_text(payload.name)
    clean_subject = sanitize_subject(payload.subject)
    clean_message = sanitize_text(payload.message)
    clean_email = payload.email.strip().lower()

    # 4. Dispatch Email
    try:
        await EmailService.send_contact_email(
            name=clean_name,
            email=clean_email,
            subject=clean_subject,
            sanitized_message=clean_message
        )
    except Exception as exc:
        logger.error(f"Error during contact email dispatch: {str(exc)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to dispatch transmission. Please try again or reach out directly."
        )

    return ContactFormResponse(
        success=True,
        message="Transmission received successfully. I will get back to you shortly!",
        timestamp=datetime.utcnow().isoformat()
    )

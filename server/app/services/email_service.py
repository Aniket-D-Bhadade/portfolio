import asyncio
import smtplib
from datetime import datetime
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import Tuple

from app.core.config import settings
from app.core.logging import logger


class EmailService:
    @staticmethod
    def _create_message_payload(
        name: str,
        email: str,
        subject: str,
        sanitized_message: str
    ) -> Tuple[str, str]:
        """Generate both plain text and clean HTML email templates."""
        timestamp = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        plain_text = f"""
=====================================================
[RETRO MAC PORTFOLIO] - NEW TRANSMISSION RECEIVED
=====================================================
Date/Time: {timestamp}
From Name: {name}
From Email: {email}
Subject  : {subject}
-----------------------------------------------------
Message:
{sanitized_message}
=====================================================
"""

        html_content = f"""
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: #f4f4f0;
      color: #000000;
      margin: 0;
      padding: 20px;
    }}
    .window {{
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border: 2px solid #000000;
      box-shadow: 4px 4px 0px #000000;
    }}
    .titlebar {{
      background: #e8e8e4;
      border-bottom: 2px solid #000000;
      padding: 8px 12px;
      display: flex;
      align-items: center;
    }}
    .dots {{
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: 1.5px solid #000000;
      margin-right: 6px;
      background: #ffffff;
    }}
    .title {{
      font-weight: bold;
      font-size: 13px;
      font-family: monospace;
      margin-left: 8px;
    }}
    .content {{
      padding: 24px;
    }}
    .field {{
      margin-bottom: 16px;
      border-bottom: 1px dashed #cccccc;
      padding-bottom: 8px;
    }}
    .field-label {{
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #666666;
      font-weight: bold;
    }}
    .field-value {{
      font-size: 15px;
      font-weight: 500;
      color: #000000;
      margin-top: 4px;
    }}
    .message-box {{
      background: #fcfcfc;
      border: 1px solid #000000;
      padding: 16px;
      white-space: pre-wrap;
      font-family: monospace;
      font-size: 14px;
      line-height: 1.6;
    }}
    .footer {{
      margin-top: 20px;
      font-size: 11px;
      color: #777777;
      text-align: center;
      font-family: monospace;
    }}
  </style>
</head>
<body>
  <div class="window">
    <div class="titlebar">
      <span class="dots"></span><span class="dots"></span>
      <span class="title">new-message-received.eml</span>
    </div>
    <div class="content">
      <div class="field">
        <div class="field-label">Sender Name</div>
        <div class="field-value">{name}</div>
      </div>
      <div class="field">
        <div class="field-label">Sender Email</div>
        <div class="field-value"><a href="mailto:{email}" style="color: #000000; text-decoration: underline;">{email}</a></div>
      </div>
      <div class="field">
        <div class="field-label">Subject</div>
        <div class="field-value">{subject}</div>
      </div>
      <div class="field">
        <div class="field-label">Timestamp</div>
        <div class="field-value">{timestamp}</div>
      </div>
      <div>
        <div class="field-label" style="margin-bottom: 8px;">Message Content</div>
        <div class="message-box">{sanitized_message}</div>
      </div>
      <div class="footer">
        Portfolio OS Contact Transmission System
      </div>
    </div>
  </div>
</body>
</html>
"""
        return plain_text, html_content

    @classmethod
    def _send_smtp_sync(
        cls,
        name: str,
        email: str,
        subject: str,
        sanitized_message: str
    ) -> bool:
        """Synchronous SMTP worker invoked via asyncio.to_thread."""
        plain_text, html_content = cls._create_message_payload(name, email, subject, sanitized_message)

        # Check if in dev mode or missing credentials
        if settings.DEV_MODE_LOG_EMAIL_ONLY or not settings.SMTP_USER or not settings.SMTP_PASSWORD:
            logger.info("\n" + plain_text)
            logger.info("Dev Mode Active: Email logged to console (no external SMTP call executed).")
            return True

        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"[Portfolio Contact] {subject}"
        msg["From"] = f"{settings.SMTP_FROM_NAME} <{settings.SMTP_FROM_EMAIL}>"
        msg["To"] = settings.CONTACT_RECIPIENT_EMAIL
        msg["Reply-To"] = email

        msg.attach(MIMEText(plain_text, "plain"))
        msg.attach(MIMEText(html_content, "html"))

        try:
            logger.info(f"Connecting to SMTP server {settings.SMTP_HOST}:{settings.SMTP_PORT}...")
            if settings.SMTP_USE_TLS:
                with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15) as server:
                    server.starttls()
                    server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
                    server.send_message(msg)
            else:
                with smtplib.SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15) as server:
                    server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
                    server.send_message(msg)

            logger.info(f"Email successfully dispatched to {settings.CONTACT_RECIPIENT_EMAIL}")
            return True
        except Exception as e:
            logger.error(f"Failed to send email via SMTP: {str(e)}", exc_info=True)
            # Raise exception so the route handler can manage the error response
            raise RuntimeError(f"Email delivery failed: {str(e)}")

    @classmethod
    async def send_contact_email(
        cls,
        name: str,
        email: str,
        subject: str,
        sanitized_message: str
    ) -> bool:
        """Asynchronously send contact email without blocking the event loop."""
        return await asyncio.to_thread(
            cls._send_smtp_sync,
            name,
            email,
            subject,
            sanitized_message
        )

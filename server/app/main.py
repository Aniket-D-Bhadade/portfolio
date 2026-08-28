from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.logging import logger
from app.core.security import SecurityHeadersMiddleware
from app.api.v1.routes_contact import router as contact_router
from app.api.v1.routes_projects import router as projects_router
from app.api.v1.routes_blog import router as blog_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(f"Starting {settings.PROJECT_NAME} v{settings.VERSION} [{settings.ENVIRONMENT}]")
    logger.info(f"Allowed CORS origins: {settings.ALLOWED_ORIGINS}")
    logger.info(f"Dev Email Logging Only: {settings.DEV_MODE_LOG_EMAIL_ONLY}")
    yield
    logger.info(f"Shutting down {settings.PROJECT_NAME}...")


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Retro Mac OSX-Themed Portfolio API with Secure Contact Form & Project/Blog Service",
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url="/redoc" if settings.DEBUG else None,
    lifespan=lifespan
)

# 1. Custom Security Headers Middleware
app.add_middleware(SecurityHeadersMiddleware)

# 2. CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS if isinstance(settings.ALLOWED_ORIGINS, list) else ["*"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

# 3. Global Exception Handler (Safe error reporting without leaking stack traces)
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception at {request.method} {request.url.path}: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "An internal server error occurred. Please try again later."}
    )

# 4. Root & Health Check Endpoints
@app.get("/", tags=["System"])
def root():
    return {
        "system": "Macintosh System 7.5 Portfolio Engine",
        "status": "online",
        "version": settings.VERSION,
        "docs": "/docs" if settings.DEBUG else "disabled"
    }


@app.get("/health", tags=["System"])
def health_check():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION
    }


# 5. Mount API v1 Routers
app.include_router(contact_router, prefix=settings.API_V1_STR)
app.include_router(projects_router, prefix=settings.API_V1_STR)
app.include_router(blog_router, prefix=settings.API_V1_STR)

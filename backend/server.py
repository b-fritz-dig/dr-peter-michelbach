from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import time
import uuid
from html import escape
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from datetime import datetime, timezone

from emailer import EMAIL_FROM_NAME, send_email

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

CONTACT_INBOX = os.environ.get('CONTACT_INBOX', '')

app = FastAPI()
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "Hello World"}


class ContactMessage(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(default="", max_length=60)
    message: str = Field(min_length=10, max_length=3000)


_rate: dict[str, list[float]] = {}


def _check_rate(ip: str) -> None:
    now = time.time()
    hits = [t for t in _rate.get(ip, []) if now - t < 600]
    if len(hits) >= 3:
        raise HTTPException(429, "Zu viele Anfragen – bitte versuchen Sie es in ein paar Minuten erneut.")
    hits.append(now)
    _rate[ip] = hits


def _contact_html(doc: dict) -> str:
    phone_row = (
        f'<tr><td style="padding:6px 24px;color:#52544D">Telefon</td>'
        f'<td style="padding:6px 24px">{escape(doc["phone"])}</td></tr>'
        if doc["phone"] else ""
    )
    return (
        '<table role="presentation" width="100%" style="font-family:Arial,sans-serif;color:#1C1D1A">'
        '<tr><td style="padding:24px;background:#575834;color:#FFFFFF;font-size:18px">'
        "Neue Kontaktanfrage über die Website</td></tr>"
        '<tr><td style="padding:24px">'
        '<table role="presentation" width="100%" style="font-size:15px">'
        f'<tr><td style="padding:6px 24px;color:#52544D">Name</td>'
        f'<td style="padding:6px 24px"><strong>{escape(doc["name"])}</strong></td></tr>'
        f'<tr><td style="padding:6px 24px;color:#52544D">E-Mail</td>'
        f'<td style="padding:6px 24px"><a href="mailto:{escape(doc["email"])}">{escape(doc["email"])}</a></td></tr>'
        f"{phone_row}"
        "</table>"
        f'<p style="padding:12px 24px 0;color:#52544D;margin:0">Nachricht</p>'
        f'<p style="padding:6px 24px 24px;white-space:pre-line;margin:0">{escape(doc["message"])}</p>'
        "</td></tr>"
        f'<tr><td style="padding:16px 24px;font-size:12px;color:#888;border-top:1px solid #E5CD8E">'
        f"Gesendet über das Kontaktformular von {escape(EMAIL_FROM_NAME)} · Großbettlingen</td></tr>"
        "</table>"
    )


@api_router.post("/contact")
async def submit_contact(payload: ContactMessage, request: Request):
    _check_rate(request.client.host if request.client else "unknown")
    doc = payload.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.contact_messages.insert_one(doc)
    if not CONTACT_INBOX:
        raise HTTPException(503, "Kontakt-Postfach ist nicht konfiguriert.")
    await send_email(
        to=[CONTACT_INBOX],
        subject=f"Kontaktanfrage von {doc['name']}",
        html=_contact_html(doc),
        idempotency_key=f"contact-{doc['id']}",
    )
    return {"status": "sent"}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

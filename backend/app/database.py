import os
from pathlib import Path
import certifi
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")
load_dotenv(BASE_DIR.parent / ".env")

MONGO_URI = os.getenv("MONGO_URI", "").strip()
if not MONGO_URI:
    raise RuntimeError("MONGO_URI is not set. Check your .env file.")

MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "aahaar_vidhi_workbook").strip()

client = AsyncIOMotorClient(
    MONGO_URI,
    tls=True,
    tlsCAFile=certifi.where(),
)
db = client[MONGO_DB_NAME]
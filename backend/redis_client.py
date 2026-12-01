import os
import redis
from dotenv import load_dotenv

load_dotenv()

REDIS_HOST = os.getenv("REDIS_HOST", "localhost")
REDIS_PORT = int(os.getenv("REDIS_PORT", 6379))

redis_client = redis.Redis(
    host=REDIS_HOST,
    port=REDIS_PORT,
    db=0,
    decode_responses=True
)

def create_session (token: str, user_id: int, expire_seconds: int = 86400) -> None:
    redis.client.setex (f"session:{token}", expire_seconds, str(user_id))

def get_session_user_id(token: str) -> int | None:
    user_id = redis_client.get(f"session:{token}")
    return int(user_id) if user_id else None


def delete_session(token: str) -> None:
    redis_client.delete(f"session:{token}")
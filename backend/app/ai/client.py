from google import genai
from app.config import settings

_client = None
_DEFAULT_MODEL = "models/gemini-flash-lite-latest"


def get_client() -> genai.Client:
    global _client
    if _client is None:
        if not settings.GEMINI_API_KEY:
            raise RuntimeError("GEMINI_API_KEY bulunamadi. backend/.env icine ekleyin.")
        _client = genai.Client(api_key=settings.GEMINI_API_KEY)
    return _client


def chat_completion(system: str, user: str, max_tokens: int = 8192) -> str:
    client = get_client()
    prompt = f"{system}\n\n{user}".strip()
    response = client.models.generate_content(
        model=_DEFAULT_MODEL,
        contents=prompt,
        config={
            "response_mime_type": "application/json",
            "max_output_tokens": max_tokens,
        },
    )
    return response.text

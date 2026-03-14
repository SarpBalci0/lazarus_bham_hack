from app.ai.client import chat_completion
from app.ai.prompts import EVAL_SYSTEM, eval_user_prompt
from app.ai.parser import parse_json_response


def evaluate_code(title: str, description: str, code: str, language: str) -> dict:
    """Returns {"score": int, "comment": str}."""
    raw = chat_completion(EVAL_SYSTEM, eval_user_prompt(title, description, code, language))
    return parse_json_response(raw)

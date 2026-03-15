from app.ai.client import chat_completion
from app.ai.prompts import EVAL_SYSTEM, SOLUTION_SYSTEM, eval_user_prompt, solution_user_prompt
from app.ai.parser import parse_json_response


def evaluate_code(title: str, description: str, code: str, language: str) -> dict:
    """Returns {"score": int, "comment": str}."""
    raw = chat_completion(EVAL_SYSTEM, eval_user_prompt(title, description, code, language))
    return parse_json_response(raw)


def generate_reference_solution(title: str, description: str, language: str) -> str:
    """Returns reference solution code as string."""
    raw = chat_completion(SOLUTION_SYSTEM, solution_user_prompt(title, description, language))
    data = parse_json_response(raw)
    solution = data.get("solution")
    return solution if isinstance(solution, str) else ""

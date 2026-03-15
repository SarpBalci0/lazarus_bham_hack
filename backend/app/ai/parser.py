import json
from typing import Any


def parse_json_response(text: str) -> Any:
    """Strip any accidental markdown fences and parse JSON."""
    text = text.strip()
    if text.startswith("```"):
        lines = text.splitlines()
        # drop first and last fence lines
        text = "\n".join(lines[1:-1] if lines[-1].startswith("```") else lines[1:])
    def escape_unescaped_newlines(raw: str) -> str:
        result = []
        in_string = False
        escape = False
        for ch in raw:
            if escape:
                result.append(ch)
                escape = False
                continue
            if ch == "\\":
                result.append(ch)
                escape = True
                continue
            if ch == "\"":
                in_string = not in_string
                result.append(ch)
                continue
            if in_string and ch in ("\n", "\r"):
                result.append("\\n")
                continue
            result.append(ch)
        return "".join(result)

    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        repaired = escape_unescaped_newlines(text)
        data = json.loads(repaired)

    if isinstance(data, str):
        data = json.loads(data)
    return data

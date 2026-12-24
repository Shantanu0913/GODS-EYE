from typing import Any


def api_response(
    data: Any,
    *,
    demo: bool,
    simulated_fields: list[str] | None = None,
):
    return {
        "data": data,
        "meta": {
            "demo": demo,
            "simulated_fields": simulated_fields or [],
        },
    }


def api_error(message: str, status_code: int, details: list | None = None):
    error = {"status_code": status_code, "message": message}
    if details is not None:
        error["details"] = details
    return {
        "data": None,
        "meta": {"demo": False, "simulated_fields": []},
        "error": error,
    }

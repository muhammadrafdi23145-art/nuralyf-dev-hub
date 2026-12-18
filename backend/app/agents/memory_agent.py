import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.memory import MemoryDistillRequest, MemoryDistillResponse

load_dotenv()


def run_memory_distill(req: MemoryDistillRequest) -> MemoryDistillResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are Dev-Mem, a technical knowledge curator for software engineering teams.
Distill the raw project notes below into a compact, reusable session memory card.

Project Name: {req.project_name}
Raw Notes:
{req.raw_notes}

Return ONLY valid JSON matching the exact schema.
- `title`: short, clear memory title.
- `summary`: 1-2 sentence distilled summary.
- `key_decisions`: 2-5 crisp bullet points of architecture/technical decisions.
- `tags`: 2-4 lowercase tags (e.g. "fastapi", "nextjs", "architecture").
- `reusable_context_prompt`: a concise block the developer can paste into future AI chats to restore full project context.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=MemoryDistillResponse,
                temperature=0.2,
            ),
        )
        return MemoryDistillResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: MemoryDistillRequest) -> MemoryDistillResponse:
    return MemoryDistillResponse(
        project_name=req.project_name,
        title=f"Context Snapshot — {req.project_name}",
        summary=req.raw_notes[:180],
        key_decisions=[req.raw_notes],
        tags=["context", "architecture", "dev-mem"],
        reusable_context_prompt=(
            f"Project: {req.project_name}\n"
            f"Context: {req.raw_notes}\n"
            "Continue development following these decisions."
        ),
    )
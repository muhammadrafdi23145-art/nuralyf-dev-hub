from pydantic import BaseModel, Field
from typing import List


class MemoryDistillRequest(BaseModel):
    project_name: str = Field(..., example="Nuralyf Developers Hub")
    raw_notes: str = Field(
        ...,
        example="Kita pakai Vercel Multi-Service dengan Next.js App Router dan FastAPI. Semua route API lewat /api/v1/*. Fallback offline wajib ada jika GEMINI_API_KEY tidak tersedia.",
    )


class MemoryDistillResponse(BaseModel):
    project_name: str
    title: str
    summary: str
    key_decisions: List[str]
    tags: List[str]
    reusable_context_prompt: str
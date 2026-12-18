from pydantic import BaseModel, Field
from typing import List


class TestingRequest(BaseModel):
    app_url: str = Field(..., example="https://nuralyf-finance-hub.vercel.app/dcf")
    user_flow: str = Field(
        ...,
        example="Buka halaman DCF, ubah nilai Initial FCF menjadi 200000, klik tombol Hitung & Analisis AI, lalu pastikan hasil Enterprise Value muncul.",
    )
    framework: str = Field(default="Playwright (TypeScript)", example="Playwright (TypeScript)")


class TestScenario(BaseModel):
    id: str
    title: str
    type: str  # Happy Path | Edge-Case | Negative
    expected: str


class TestingResponse(BaseModel):
    app_url: str
    framework: str
    summary: str
    scenarios: List[TestScenario]
    test_script: str
    run_command: str
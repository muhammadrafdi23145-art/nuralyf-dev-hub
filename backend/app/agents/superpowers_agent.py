import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.superpowers import SuperpowersRequest, SuperpowersResponse

load_dotenv()


def run_superpowers_planner(req: SuperpowersRequest) -> SuperpowersResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Staff Software Engineer specializing in PRD planning and Test-Driven Development (TDD).
Create a concise, actionable technical plan and TDD test checklist for this feature.

Feature Name: {req.feature_name}
Description: {req.description}
Tech Stack: {req.tech_stack}

Return ONLY valid JSON matching the exact schema.
Include a short, clean pytest or jest/vitest snippet in `starter_test_code`.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=SuperpowersResponse,
                temperature=0.3,
            ),
        )
        return SuperpowersResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: SuperpowersRequest) -> SuperpowersResponse:
    return SuperpowersResponse(
        feature_name=req.feature_name,
        summary=f"Rencana teknis dan TDD baseline untuk {req.feature_name} menggunakan {req.tech_stack}.",
        architecture_notes=[
            "Pisahkan business logic dari layer API/UI agar mudah di-unit-test.",
            "Gunakan validasi schema ketat untuk semua input dan output.",
        ],
        tasks=[
            {"phase": "1. Schema & Contract", "task": "Definisikan tipe data dan kontrak API.", "priority": "High"},
            {"phase": "2. Red (Write Tests)", "task": "Tulis unit test gagal sebelum implementasi.", "priority": "High"},
            {"phase": "3. Green (Implement)", "task": "Implementasikan kode minimal hingga semua test lulus.", "priority": "Medium"},
            {"phase": "4. Refactor", "task": "Rapikan kode dan pastikan error handling lengkap.", "priority": "Low"},
        ],
        tdd_checklist=[
            {"id": "TC-01", "scenario": "Input valid menghasilkan respons sukses.", "expected_result": "Status 200 & struktur data sesuai schema.", "type": "Unit"},
            {"id": "TC-02", "scenario": "Input kosong/tidak valid ditolak.", "expected_result": "Status 422 / pesan error jelas.", "type": "Edge-Case"},
        ],
        starter_test_code=(
            f"def test_{req.feature_name.lower().replace(' ', '_')}_happy_path():\n"
            f"    # Arrange\n"
            f"    payload = {{'name': '{req.feature_name}'}}\n"
            f"    # Act & Assert\n"
            f"    assert payload['name'] != ''\n"
        ),
    )
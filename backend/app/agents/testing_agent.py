import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.testing import TestingRequest, TestingResponse

load_dotenv()


def run_webapp_testing(req: TestingRequest) -> TestingResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Senior QA Automation Engineer specializing in browser E2E testing.
Generate a clean test plan and ready-to-run E2E test script based on the user input.

Target URL: {req.app_url}
User Flow / Requirements: {req.user_flow}
Framework: {req.framework}

Return ONLY valid JSON matching the exact schema.
- `scenarios`: 3-5 focused scenarios covering Happy Path, Edge-Case, and Negative cases.
- `test_script`: clean, idiomatic, runnable script in {req.framework}.
- `run_command`: exact CLI command to run the test.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=TestingResponse,
                temperature=0.25,
            ),
        )
        return TestingResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: TestingRequest) -> TestingResponse:
    return TestingResponse(
        app_url=req.app_url,
        framework=req.framework,
        summary=f"Rencana pengujian E2E dan skrip {req.framework} untuk {req.app_url}.",
        scenarios=[
            {
                "id": "E2E-01",
                "title": "Happy path flow utama",
                "type": "Happy Path",
                "expected": "Halaman termuat dan hasil utama tampil tanpa error.",
            },
            {
                "id": "E2E-02",
                "title": "Validasi input kosong",
                "type": "Negative",
                "expected": "Form menolak submit atau menampilkan pesan validasi.",
            },
        ],
        test_script=(
            f"import {{ test, expect }} from '@playwright/test';\n\n"
            f"test('main user flow', async ({{ page }}) => {{\n"
            f"  await page.goto('{req.app_url}');\n"
            f"  await expect(page).toHaveTitle(/.+/);\n"
            f"}});\n"
        ),
        run_command="npx playwright test",
    )
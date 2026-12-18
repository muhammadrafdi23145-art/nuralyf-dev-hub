import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.skills import SkillCreatorRequest, SkillCreatorResponse

load_dotenv()


def run_skill_creator(req: SkillCreatorRequest) -> SkillCreatorResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are an expert AI Prompt Engineer and Agent Skill Architect.
Scaffold a complete, production-ready custom AI skill based on the user request.

Skill Name: {req.skill_name}
Role/Persona: {req.role}
Goal: {req.goal}
Preferred Export Format: {req.output_format}

Return ONLY valid JSON matching the exact schema.
- `system_prompt`: clear, structured, actionable system instruction.
- `rules`: 4-6 concise, strict behavioral rules.
- `example_input` and `example_output`: realistic short few-shot pair.
- `formatted_export`: the full skill packaged cleanly in {req.output_format} format.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=SkillCreatorResponse,
                temperature=0.3,
            ),
        )
        return SkillCreatorResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: SkillCreatorRequest) -> SkillCreatorResponse:
    return SkillCreatorResponse(
        skill_name=req.skill_name,
        role=req.role,
        summary=f"Custom AI skill '{req.skill_name}' sebagai {req.role}.",
        system_prompt=(
            f"You are {req.role}. Your goal is: {req.goal}\n"
            "Respond clearly, accurately, and concisely."
        ),
        rules=[
            "Selalu fokus pada tujuan utama pengguna.",
            "Berikan jawaban terstruktur dan mudah langsung digunakan.",
            "Jangan mengarang fakta di luar konteks yang diberikan.",
        ],
        example_input="Tolong review snippet kode ini.",
        example_output="1. Potensi bug...\n2. Saran optimasi...\n3. Kesimpulan.",
        formatted_export=(
            f"# {req.skill_name}\n\n"
            f"**Role:** {req.role}\n\n"
            f"**Goal:** {req.goal}\n"
        ),
    )
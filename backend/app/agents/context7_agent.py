import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.context7 import Context7Request, Context7Response

load_dotenv()


def run_context7_lookup(req: Context7Request) -> Context7Response:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are Context7, a precise technical documentation assistant.
Provide a concise, version-exact cheatsheet and API reference for the requested library and topic.

Library: {req.library_name}
Version: {req.version}
Topic: {req.topic}

Return ONLY valid JSON matching the exact schema.
Ensure all code snippets are accurate, idiomatic, and directly usable for the specified version.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=Context7Response,
                temperature=0.2,
            ),
        )
        return Context7Response(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: Context7Request) -> Context7Response:
    return Context7Response(
        library_name=req.library_name,
        version=req.version,
        topic=req.topic,
        summary=f"Ringkasan referensi cepat untuk {req.library_name} ({req.version}) pada topik '{req.topic}'.",
        key_concepts=[
            f"Pastikan versi {req.library_name} di package.json/requirements.txt sesuai dengan {req.version}.",
            "Gunakan konfigurasi resmi dan pola terbaru yang direkomendasikan dokumentasi.",
        ],
        snippets=[
            {
                "title": f"Contoh Dasar — {req.topic}",
                "description": f"Boilerplate awal untuk {req.library_name} versi {req.version}.",
                "code": f"// Tambahkan implementasi {req.topic} di sini\n// Library: {req.library_name}@{req.version}\n",
            }
        ],
        migration_notes=[
            "Periksa changelog resmi jika melakukan upgrade mayor.",
        ],
        gotchas=[
            "Perhatikan perbedaan API antara versi lama dan versi terbaru.",
        ],
    )
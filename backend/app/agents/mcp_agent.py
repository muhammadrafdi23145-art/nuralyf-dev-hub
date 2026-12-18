import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.mcp import McpRequest, McpResponse

load_dotenv()


def run_mcp_builder(req: McpRequest) -> McpResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are an expert MCP (Model Context Protocol) Architect.
Design a clean, ready-to-use MCP server specification based on the user request.

Server / Tool Name: {req.tool_name}
Description & Actions: {req.description}
Target Language/Framework: {req.language}

Return ONLY valid JSON matching the exact schema.
- `tools`: list of 2-4 focused MCP tools with valid JSON Schema string in `parameters_json`.
- `server_code`: concise, runnable boilerplate code using {req.language}.
- `client_config_json`: valid JSON snippet for `mcpServers` config.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=McpResponse,
                temperature=0.25,
            ),
        )
        return McpResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: McpRequest) -> McpResponse:
    safe_name = req.tool_name.lower().replace(" ", "_")
    return McpResponse(
        tool_name=req.tool_name,
        summary=f"Boilerplate MCP Server untuk '{req.tool_name}' menggunakan {req.language}.",
        tools=[
            {
                "name": f"{safe_name}_query",
                "description": req.description,
                "parameters_json": '{"type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]}',
            }
        ],
        server_code=(
            f"from mcp.server.fastmcp import FastMCP\n\n"
            f'mcp = FastMCP("{req.tool_name}")\n\n'
            f"@mcp.tool()\n"
            f"def {safe_name}_query(query: str) -> str:\n"
            f'    """{req.description}"""\n'
            f'    return f"Result for: {{query}}"\n\n'
            f'if __name__ == "__main__":\n'
            f"    mcp.run()\n"
        ),
        client_config_json=(
            f'{{\n'
            f'  "mcpServers": {{\n'
            f'    "{safe_name}": {{\n'
            f'      "command": "python",\n'
            f'      "args": ["{safe_name}_server.py"]\n'
            f'    }}\n'
            f'  }}\n'
            f'}}'
        ),
    )
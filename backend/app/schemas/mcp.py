from pydantic import BaseModel, Field
from typing import List


class McpRequest(BaseModel):
    tool_name: str = Field(..., example="weather-mcp")
    description: str = Field(
        ...,
        example="Ambil data cuaca terkini dan prakiraan 5 hari berdasarkan nama kota.",
    )
    language: str = Field(default="Python (FastMCP)", example="Python (FastMCP)")


class McpToolDef(BaseModel):
    name: str
    description: str
    parameters_json: str


class McpResponse(BaseModel):
    tool_name: str
    summary: str
    tools: List[McpToolDef]
    server_code: str
    client_config_json: str
from pydantic import BaseModel, Field
from typing import List


class SkillCreatorRequest(BaseModel):
    skill_name: str = Field(..., example="Code Reviewer Pro")
    role: str = Field(..., example="Senior Staff Engineer")
    goal: str = Field(
        ...,
        example="Menganalisis pull request untuk bug, masalah performa, dan pelanggaran clean code.",
    )
    output_format: str = Field(default="Markdown", example="Markdown")


class SkillCreatorResponse(BaseModel):
    skill_name: str
    role: str
    summary: str
    system_prompt: str
    rules: List[str]
    example_input: str
    example_output: str
    formatted_export: str
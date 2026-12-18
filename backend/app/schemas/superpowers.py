from pydantic import BaseModel, Field
from typing import List


class SuperpowersRequest(BaseModel):
    feature_name: str = Field(..., example="User Authentication with JWT")
    description: str = Field(..., example="Login, register, refresh token, and protected routes.")
    tech_stack: str = Field(default="Next.js + FastAPI + PostgreSQL")


class TaskItem(BaseModel):
    phase: str
    task: str
    priority: str


class TestCase(BaseModel):
    id: str
    scenario: str
    expected_result: str
    type: str  # Unit | Integration | Edge-Case


class SuperpowersResponse(BaseModel):
    feature_name: str
    summary: str
    architecture_notes: List[str]
    tasks: List[TaskItem]
    tdd_checklist: List[TestCase]
    starter_test_code: str
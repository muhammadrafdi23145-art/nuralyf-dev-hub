from pydantic import BaseModel, Field
from typing import List


class Context7Request(BaseModel):
    library_name: str = Field(..., example="Next.js")
    version: str = Field(default="latest", example="15")
    topic: str = Field(..., example="App Router Server Actions")


class ApiSnippet(BaseModel):
    title: str
    description: str
    code: str


class Context7Response(BaseModel):
    library_name: str
    version: str
    topic: str
    summary: str
    key_concepts: List[str]
    snippets: List[ApiSnippet]
    migration_notes: List[str]
    gotchas: List[str]
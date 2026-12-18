from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas.superpowers import SuperpowersRequest, SuperpowersResponse
from app.agents.superpowers_agent import run_superpowers_planner
from app.schemas.context7 import Context7Request, Context7Response
from app.agents.context7_agent import run_context7_lookup
from app.schemas.mcp import McpRequest, McpResponse
from app.agents.mcp_agent import run_mcp_builder
from app.schemas.skills import SkillCreatorRequest, SkillCreatorResponse
from app.agents.skills_agent import run_skill_creator
from app.schemas.testing import TestingRequest, TestingResponse
from app.agents.testing_agent import run_webapp_testing
from app.schemas.memory import MemoryDistillRequest, MemoryDistillResponse
from app.agents.memory_agent import run_memory_distill

app = FastAPI(title="Nuralyf Group — Developers Hub API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "nuralyf-dev-hub-backend"}


@app.post("/api/v1/superpowers/plan", response_model=SuperpowersResponse)
def superpowers_plan(payload: SuperpowersRequest):
    return run_superpowers_planner(payload)

@app.post("/api/v1/context7/docs", response_model=Context7Response)
def context7_docs(payload: Context7Request):
    return run_context7_lookup(payload)

@app.post("/api/v1/mcp/build", response_model=McpResponse)
def mcp_build(payload: McpRequest):
    return run_mcp_builder(payload)

@app.post("/api/v1/skills/create", response_model=SkillCreatorResponse)
def skills_create(payload: SkillCreatorRequest):
    return run_skill_creator(payload)

@app.post("/api/v1/testing/generate", response_model=TestingResponse)
def testing_generate(payload: TestingRequest):
    return run_webapp_testing(payload)

@app.post("/api/v1/memory/distill", response_model=MemoryDistillResponse)
def memory_distill(payload: MemoryDistillRequest):
    return run_memory_distill(payload)
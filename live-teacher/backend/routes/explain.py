from fastapi import APIRouter
from models import ExplainRequest, ExplainResponse
from grok_client import explain_step

router = APIRouter()

@router.post("/explain", response_model=ExplainResponse)
async def explain(request: ExplainRequest):
    result = await explain_step(request.step, request.code, request.mode)
    return ExplainResponse(**result)

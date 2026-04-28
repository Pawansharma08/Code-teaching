from fastapi import APIRouter, HTTPException
from models import ExecuteRequest, ExecutionResponse
from executor import trace_execution

router = APIRouter()

@router.post("/execute", response_model=ExecutionResponse)
async def execute_code(request: ExecuteRequest):
    if request.language != "python":
        raise HTTPException(status_code=400, detail="Only Python is currently supported for server-side tracing.")
        
    result = trace_execution(request.code)
    return ExecutionResponse(**result)

from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class ExecutionStep(BaseModel):
    step_index: int
    line_number: int
    line_text: str
    local_vars: Dict[str, Any]
    call_stack: List[str]
    stdout_delta: str
    event_type: str
    timestamp: float

class ExecutionResponse(BaseModel):
    steps: List[ExecutionStep]
    total_lines: int
    error: Optional[str] = None
    final_output: str

class ExecuteRequest(BaseModel):
    code: str
    language: str

class ExplainRequest(BaseModel):
    step: ExecutionStep
    code: str
    mode: str

class ExplainResponse(BaseModel):
    explanation: str
    quiz_question: Optional[str] = None

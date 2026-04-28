from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import json
import asyncio
from executor import trace_execution

router = APIRouter()

@router.websocket("/ws/execute")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()
            payload = json.loads(data)
            command = payload.get("command")
            
            if command == "execute":
                code = payload.get("code", "")
                result = trace_execution(code)
                steps = result.get("steps", [])
                
                await websocket.send_json({
                    "type": "init",
                    "total_lines": result.get("total_lines", 0),
                    "error": result.get("error"),
                    "final_output": result.get("final_output")
                })
                
                for step in steps:
                    await asyncio.sleep(0.05)
                    await websocket.send_json({
                        "type": "step",
                        "step": step.model_dump()
                    })
                
                await websocket.send_json({"type": "complete"})
                
    except WebSocketDisconnect:
        pass
    except Exception as e:
        await websocket.send_json({"type": "error", "message": str(e)})

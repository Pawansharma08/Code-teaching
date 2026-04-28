import sys
import io
import time
from typing import List, Dict, Any
from RestrictedPython import compile_restricted
from RestrictedPython import safe_globals, utility_builtins
from models import ExecutionStep
from config import settings

def trace_execution(code: str) -> dict:
    steps = []
    output_capture = io.StringIO()
    original_stdout = sys.stdout
    original_stderr = sys.stderr
    
    sys.stdout = output_capture
    sys.stderr = output_capture
    
    current_step_index = 0
    start_time = time.time()
    last_output_len = 0
    code_lines = code.split('\n')
    
    timeout = settings.MAX_EXECUTION_TIME
    
    def tracer(frame, event, arg):
        nonlocal current_step_index, last_output_len
        
        if time.time() - start_time > timeout:
            raise TimeoutError("Execution exceeded max time allowed")
            
        if 'executor.py' in frame.f_code.co_filename or frame.f_code.co_name == '<module>':
            if event == 'call' and frame.f_code.co_name == '<module>': pass
            elif 'RestrictedPython' in frame.f_code.co_filename: return tracer
        
        line_num = frame.f_lineno
        line_text = code_lines[line_num - 1] if 0 < line_num <= len(code_lines) else ""
        
        local_vars = {}
        for k, v in frame.f_locals.items():
            if not k.startswith('_'):
                try:
                    if isinstance(v, (int, float, str, bool, list, dict, type(None))):
                        local_vars[k] = repr(v) if not isinstance(v, (int, float, str, bool, type(None))) else str(v)
                    else:
                        local_vars[k] = f"<{type(v).__name__}>"
                except Exception:
                    local_vars[k] = "<Unserializable>"
                    
        call_stack = []
        f = frame
        while f:
            if f.f_code.co_name not in ('<module>', 'sandbox_exec', 'tracer', '<lambda>'):
                call_stack.append(f.f_code.co_name)
            if 'executor.py' in f.f_code.co_filename: break
            f = f.f_back
        call_stack.reverse()
        
        current_output = output_capture.getvalue()
        stdout_delta = current_output[last_output_len:]
        last_output_len = len(current_output)
        
        step = ExecutionStep(
            step_index=current_step_index,
            line_number=line_num,
            line_text=line_text.strip(),
            local_vars=local_vars,
            call_stack=call_stack,
            stdout_delta=stdout_delta,
            event_type=event,
            timestamp=time.time() - start_time
        )
        
        if getattr(frame.f_code, "co_filename", "") == "<string>":
            steps.append(step)
            current_step_index += 1
            
        return tracer

    error = None
    my_globals = dict(safe_globals)
    my_globals['__builtins__'] = utility_builtins
    loc = {}
    
    try:
        byte_code = compile_restricted(code, '<string>', 'exec')
        sys.settrace(tracer)
        exec(byte_code, my_globals, loc)
        sys.settrace(None)
    except TimeoutError as te:
        sys.settrace(None)
        error = str(te)
    except Exception as e:
        sys.settrace(None)
        error = f"{type(e).__name__}: {str(e)}"
    finally:
        sys.settrace(None)
        sys.stdout = original_stdout
        sys.stderr = original_stderr
        
    final_output = output_capture.getvalue()
    if len(final_output) > last_output_len and steps:
        steps[-1].stdout_delta += final_output[last_output_len:]
        
    return {
        "steps": steps,
        "total_lines": len(code_lines),
        "error": error,
        "final_output": final_output
    }

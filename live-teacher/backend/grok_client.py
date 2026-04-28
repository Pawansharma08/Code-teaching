import os
from openai import AsyncOpenAI
from models import ExecutionStep
from config import settings

client = AsyncOpenAI(
    api_key=settings.GROK_API_KEY,
    base_url="https://api.x.ai/v1"
)

async def explain_step(step: ExecutionStep, code: str, mode: str) -> dict:
    system_prompt = """You are CodeTeacher, a friendly tutor teaching a beginner.
When code executes, explain EXACTLY what happened on that line in simple English.
Be specific: mention variable names, their values, and WHY it happened.
Example: 'Python called the print() function with the value "pawan". 
This will display the word pawan on the screen.'
Keep it to 2-3 sentences. Be warm and encouraging.
For interview mode, add a quiz question at the end prefixed with QUIZ:"""

    user_message = f"""
The user wrote this Python code:
{code}

Right now, execution is on line {step.line_number}: `{step.line_text}`
Event type: {step.event_type}
Variables in memory: {step.local_vars if step.local_vars else "none yet"}
Latest output (terminal): {step.stdout_delta if step.stdout_delta else "no output yet"}

Explain what is happening RIGHT NOW on this line to a complete beginner.
Be specific about what `{step.line_text.strip()}` does and what the output will be."""

    if settings.GROK_API_KEY == "YOUR_GROK_API_KEY_HERE":
        return {"explanation": "AI Teacher is offline: Please set a valid GROK_API_KEY in your .env file.", "quiz_question": None}

    try:
        response = await client.chat.completions.create(
            model="grok-3-mini",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_message}
            ],
            max_tokens=200,
            temperature=0.3
        )
        content = response.choices[0].message.content.strip()
        quiz_question = None
        
        if "QUIZ:" in content:
            parts = content.split("QUIZ:")
            content = parts[0].strip()
            quiz_question = parts[1].strip()
            
        return {"explanation": content, "quiz_question": quiz_question}
    except Exception as e:
        error_msg = str(e)
        if "API key" in error_msg:
            return {"explanation": "Invalid API Key: Please check your GROK_API_KEY configuration.", "quiz_question": None}
        return {"explanation": f"Wait, I hit a snag: {error_msg}", "quiz_question": None}

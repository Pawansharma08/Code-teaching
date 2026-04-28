from fastapi import APIRouter

router = APIRouter()

@router.get("/lessons")
async def get_lessons():
    return []

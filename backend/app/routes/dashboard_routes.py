from fastapi import APIRouter
from app.db import db
from app.services.compliance import calculate_compliance

router = APIRouter()

@router.get("/")
async def get_dashboard():
    tasks = [t async for t in db.tasks.find()]
    participation = [p async for p in db.participation.find()]
    return calculate_compliance(tasks, participation)
from fastapi import APIRouter
from app.db import db
from app.models.drill import Drill
from app.utils.helpers import serialize_list

router = APIRouter()

@router.post("/")
async def create_drill(drill: Drill):
    await db.drills.insert_one(drill.dict())
    return {"message": "Drill created"}

@router.get("/")
async def get_drills():
    drills = [d async for d in db.drills.find()]
    return serialize_list(drills)
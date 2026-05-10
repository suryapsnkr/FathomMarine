from fastapi import APIRouter, Depends, Query, HTTPException
from app.db import db
from app.models.task import Task
from app.utils.helpers import serialize_list
from app.utils.dependencies import get_current_user, require_admin
from bson import ObjectId

router = APIRouter()

@router.post("/")
async def create_task(task: Task, user=Depends(require_admin)):
    await db.tasks.insert_one(task.dict())
    return {"message": "Task created"}

@router.get("/")
async def get_tasks(
    ship: str = Query(None),
    status: str = Query(None),
    user=Depends(get_current_user)
):
    query = {}
    if ship:
        query["ship"] = ship
    if status:
        query["status"] = status

    tasks = [t async for t in db.tasks.find(query)]
    return serialize_list(tasks)

@router.put("/{id}")
async def update_task(id: str, data: dict, user=Depends(get_current_user)):
    await db.tasks.update_one({"_id": ObjectId(id)}, {"$set": data})
    return {"message": "Updated"}

@router.get("/{id}")
async def get_task(id: str):
    task = await db.tasks.find_one({"_id": ObjectId(id)})
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return serialize_doc(task)
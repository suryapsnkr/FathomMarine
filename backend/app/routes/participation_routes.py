from fastapi import APIRouter, HTTPException
from app.db import db
from bson import ObjectId

router = APIRouter()

@router.post("/")
async def mark_attendance(data: dict):
    drill_id = data.get("drill_id")
    crew_id = data.get("crew_id")
    attended = data.get("attended")

    if not drill_id or not crew_id:
        raise HTTPException(status_code=400, detail="Missing drill_id or crew_id")

    # ✅ Convert drill_id to ObjectId if needed
    try:
        drill_obj_id = ObjectId(drill_id)
    except:
        drill_obj_id = drill_id  # fallback if already stored as string

    # ✅ CHECK EXISTING ENTRY
    existing = await db.participation.find_one({
        "drill_id": drill_obj_id,
        "crew_id": crew_id
    })

    if existing:
        # ✅ UPDATE (NO DUPLICATE)
        await db.participation.update_one(
            {"_id": existing["_id"]},
            {"$set": {"attended": attended}}
        )
        return {"message": "Attendance updated"}

    # ✅ INSERT NEW
    await db.participation.insert_one({
        "drill_id": drill_obj_id,
        "crew_id": crew_id,
        "attended": attended
    })

    return {"message": "Attendance marked"}
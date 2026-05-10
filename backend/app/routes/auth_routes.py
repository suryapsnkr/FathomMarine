from fastapi import APIRouter, HTTPException
from app.db import db
from app.models.user import User, LoginUser
from app.utils.auth import hash_password, verify_password, create_token
from bson import ObjectId

router = APIRouter()

@router.post("/register")
async def register(user: User):
    existing = await db.users.find_one({"username": user.username})
    if existing:
        raise HTTPException(status_code=400, detail="User exists")

    user.password = hash_password(user.password)
    result = await db.users.insert_one(user.dict())

    return {
        "message": "User created",
        "user_id": str(result.inserted_id)   # ✅ optional but useful
    }


@router.post("/login")
async def login(user: LoginUser):
    db_user = await db.users.find_one({"username": user.username})

    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({
        "username": user.username,
        "role": db_user["role"]
    })

    return {
        "access_token": token,
        "role": db_user["role"],
        "user_id": str(db_user["_id"])   # ✅ IMPORTANT FIX
    }
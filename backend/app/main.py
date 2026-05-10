from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import (
    task_routes,
    drill_routes,
    participation_routes,
    dashboard_routes,
    auth_routes
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(task_routes.router, prefix="/tasks")
app.include_router(drill_routes.router, prefix="/drills")
app.include_router(participation_routes.router, prefix="/participation")
app.include_router(dashboard_routes.router, prefix="/dashboard")
app.include_router(auth_routes.router, prefix="/auth")

@app.get("/")
def root():
    return {"message": "API Running"}
from pydantic import BaseModel
from datetime import datetime

class Task(BaseModel):
    title: str
    ship: str
    assigned_to: str
    status: str = "Pending"
    due_date: datetime
    completed_at: datetime | None = None
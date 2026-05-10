from pydantic import BaseModel
from datetime import datetime

class Drill(BaseModel):
    type: str
    ship: str
    scheduled_date: datetime
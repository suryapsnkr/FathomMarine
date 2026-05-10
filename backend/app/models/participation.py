from pydantic import BaseModel

class Participation(BaseModel):
    drill_id: str
    crew_id: str
    attended: bool
from pydantic import BaseModel

class Bill(BaseModel):
    userid: str
    dueDate: str  # DD/MM/YYYY
    name: str
    phone: str

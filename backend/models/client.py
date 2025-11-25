from pydantic import BaseModel

class Client(BaseModel):
    id: str | None = None
    full_name: str
    owner: str

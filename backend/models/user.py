from pydantic import BaseModel

class User(BaseModel):
    username: str
    password: str
    email: str
    verified: bool = False
    otp: str | None = None


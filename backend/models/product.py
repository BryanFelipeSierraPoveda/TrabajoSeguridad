from pydantic import BaseModel

class Product(BaseModel):
    id: str
    client_id: str
    type: str  # "ahorros", "corriente"
    balance: float = 0.0

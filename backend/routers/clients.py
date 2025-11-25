from fastapi import APIRouter
from models.client import Client
from utils.storage import load_data, save_data
import uuid

router = APIRouter()
DB = "database/clients.json"

@router.post("/create")
def create_client(client: Client):
    clients = load_data(DB)

    new_client = {
        "id": str(uuid.uuid4()),
        "full_name": client.full_name,
        "owner": client.owner
    }

    clients.append(new_client)
    save_data(DB, clients)

    return {"status": "Cliente creado", "client": new_client}


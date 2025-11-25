import uuid
from fastapi import APIRouter, HTTPException
from models.product import Product
from utils.storage import load_data, save_data

router = APIRouter()
DB = "database/products.json"

@router.post("/create")
def create_product(client_id: str, type: str):
    products = load_data(DB)

    new_product = Product(
        id=str(uuid.uuid4()),
        client_id=client_id,
        type=type
    )

    products.append(new_product.dict())
    save_data(DB, products)

    return {"status": "Producto creado", "product": new_product}

@router.post("/deposit")
def deposit(product_id: str, amount: float):
    products = load_data(DB)

    for p in products:
        if p["id"] == product_id:
            p["balance"] += amount
            save_data(DB, products)
            return {"status": "Consignación exitosa", "saldo": p["balance"]}

    raise HTTPException(404, "Producto no encontrado")

@router.post("/withdraw")
def withdraw(product_id: str, amount: float):
    products = load_data(DB)

    for p in products:
        if p["id"] == product_id:
            if p["balance"] < amount:
                raise HTTPException(400, "Fondos insuficientes")
            p["balance"] -= amount
            save_data(DB, products)
            return {"status": "Retiro exitoso", "saldo": p["balance"]}

    raise HTTPException(404, "Producto no encontrado")

@router.get("/balance")
def balance(product_id: str):
    products = load_data(DB)

    for p in products:
        if p["id"] == product_id:
            return {"saldo": p["balance"]}

    raise HTTPException(404, "Producto no encontrado")

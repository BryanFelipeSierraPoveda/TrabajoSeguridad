from fastapi import FastAPI
from routers import auth, clients, products

app = FastAPI(title="MiniBanco 2FA")

app.include_router(auth.router, prefix="/auth")
app.include_router(clients.router, prefix="/clients")
app.include_router(products.router, prefix="/products")

@app.get("/")
def home():
    return {"status": "Backend funcionando"}

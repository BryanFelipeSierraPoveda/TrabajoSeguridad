from fastapi import APIRouter, HTTPException
from models.user import User
from utils.storage import load_data, save_data
from utils.otp import generate_otp

router = APIRouter()
DB = "database/users.json"

@router.post("/register")
def register(user: User):
    users = load_data(DB)

    for u in users:
        if u["username"] == user.username:
            raise HTTPException(400, "Usuario ya existe")

    otp = generate_otp()
    user.otp = otp
    users.append(user.dict())
    save_data(DB, users)

    return {"status": "Usuario registrado", "otp_debug": otp}

@router.post("/verify")
def verify(username: str, otp: str):
    users = load_data(DB)

    for u in users:
        if u["username"] == username:
            if u["otp"] == otp:
                u["verified"] = True
                u["otp"] = None
                save_data(DB, users)
                return {"status": "Cuenta verificada"}
            raise HTTPException(400, "OTP incorrecto")

    raise HTTPException(404, "Usuario no encontrado")

@router.post("/login")
def login(username: str, password: str):
    users = load_data(DB)

    for u in users:
        if u["username"] == username and u["password"] == password:
            if not u["verified"]:
                raise HTTPException(400, "Debes verificar tu correo primero")
            return {"status": "Login exitoso"}

    raise HTTPException(400, "Credenciales inválidas")

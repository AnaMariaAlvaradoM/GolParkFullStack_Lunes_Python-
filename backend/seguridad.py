from datetime import datetime, timedelta, timezone

import jwt
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from pwdlib import PasswordHash

from datos import buscar_usuario

# Por ahora la clave vive aquí; en la Fase 8 sale del código.
SECRET_KEY = "golpark-clave-de-desarrollo-cambiar-en-la-fase-8"
ALGORITMO = "HS256"
MINUTOS_DE_SESION = 30

cifrador = PasswordHash.recommended()
esquema = OAuth2PasswordBearer(tokenUrl="auth/token")


def cifrar(contrasena):
    return cifrador.hash(contrasena)


def verificar(contrasena, cifrada):
    return cifrador.verify(contrasena, cifrada)


def crear_token(correo):
    vence = datetime.now(timezone.utc) + timedelta(minutes=MINUTOS_DE_SESION)
    return jwt.encode({"sub": correo, "exp": vence}, SECRET_KEY, algorithm=ALGORITMO)


def usuario_actual(token: str = Depends(esquema)):
    sin_sesion = HTTPException(
        status_code=401,
        detail="Tu sesión no es válida. Ingresa de nuevo.",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        datos = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITMO])
    except jwt.InvalidTokenError:
        raise sin_sesion
    usuario = buscar_usuario(datos.get("sub"))
    if usuario is None:
        raise sin_sesion
    return usuario

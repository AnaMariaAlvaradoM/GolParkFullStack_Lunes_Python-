from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm

from datos import buscar_usuario
from modelos import Token, Usuario
from seguridad import crear_token, usuario_actual, verificar

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/token", response_model=Token)
def iniciar_sesion(formulario: OAuth2PasswordRequestForm = Depends()):
    usuario = buscar_usuario(formulario.username)
    if usuario is None or not verificar(formulario.password, usuario["contrasena_cifrada"]):
        raise HTTPException(
            status_code=401,
            detail="Correo o contraseña incorrectos.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return {"access_token": crear_token(usuario["correo"]), "token_type": "bearer"}


@router.get("/yo", response_model=Usuario)
def ver_perfil(usuario: dict = Depends(usuario_actual)):
    return usuario

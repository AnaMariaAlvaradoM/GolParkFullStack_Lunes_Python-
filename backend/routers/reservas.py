from fastapi import APIRouter, HTTPException

from datos import buscar_turno, reservas
from modelos import Reserva, ReservaCrear

router = APIRouter(prefix="/reservas", tags=["reservas"])


@router.post("", response_model=Reserva, status_code=201)
def crear_reserva(datos: ReservaCrear):
    turno = buscar_turno(datos.turno_id)
    if turno is None:
        raise HTTPException(status_code=404, detail="Ese Turno no existe.")
    if turno["disponible"] is False:
        raise HTTPException(status_code=409, detail="Ese turno ya está ocupado.")
    turno["disponible"] = False
    reserva = {
        "id": len(reservas) + 1,
        "cancha": turno["cancha"],
        "hora": turno["hora"],
        **datos.model_dump(),
    }
    reservas.append(reserva)
    return reserva


@router.get("", response_model=list[Reserva])
def listar_reservas():
    return reservas
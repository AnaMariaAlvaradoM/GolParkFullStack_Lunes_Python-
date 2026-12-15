from itertools import count
from fastapi import APIRouter, HTTPException

from datos import buscar_turno, reservas
from modelos import Reserva, ReservaCrear

router = APIRouter(prefix="/reservas", tags=["reservas"])
consecutivo = count(1)


@router.post("", response_model=Reserva, status_code=201)
def crear_reserva(datos: ReservaCrear):
    turno = buscar_turno(datos.turno_id)

    if turno is None:
        raise HTTPException(
            status_code=404,
            detail="Ese turno no existe."
        )

    if turno["disponible"] is False:
        raise HTTPException(
            status_code=409,
            detail="Ese turno ya está ocupado."
        )

    turno["disponible"] = False

    reserva = {
        "id": next(consecutivo),
        "turno_id": datos.turno_id,
        "equipo": datos.equipo,
        "celular": datos.celular,
        "cancha": turno["cancha"],
        "hora": turno["hora"],
    }

    reservas.append(reserva)

    return reserva


@router.get("", response_model=list[Reserva])
def listar_reservas():
    return reservas


@router.delete("/{reserva_id}", status_code=204)
def cancelar_reserva(reserva_id: int):
    for reserva in reservas:
        if reserva["id"] == reserva_id:
            reservas.remove(reserva)

            turno = buscar_turno(reserva["turno_id"])
            turno["disponible"] = True

            return

    raise HTTPException(
        status_code=404,
        detail="Esa reserva no existe."
    )

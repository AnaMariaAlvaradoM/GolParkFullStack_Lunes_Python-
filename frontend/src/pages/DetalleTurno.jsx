import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import FormularioReserva from "../components/FormularioReserva.jsx";
import { obtenerTurno } from "../services/turnosService.js";
import { crearReserva } from "../services/reservasService.js";
import { formatearPrecio } from "../utils/formato.js";

function DetalleClase() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [turno, setTurno] = useState(null);
  const [error, setError] = useState("");
  const [errorReserva, setErrorReserva] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await obtenerTurno(id);
        setTurno(datos);
      } catch (falla) {
        if (falla.response?.status === 404) {
          setError("Ese turno no existe.");
        } else {
          setError("No pudimos conectar con el servidor. Intenta más tarde.");
        }
      }
    }
    cargar();
  }, [id]);

  async function confirmar(datos) {
    try {
      await crearReserva({ ...datos, turno_id: turno.id });
      navigate("/mis-reservas");
      return true
    } catch (falla) {
      if (falla.response?.status === 409) {
        setErrorReserva("Ese turno ya está ocupado.");
        return false
      } else {
        setErrorReserva("No pudimos guardar tu reserva. Intenta de nuevo en un momento.");
        return false
      }
    }
  }

  if (error) {
    return <p className="font-bold text-red-600">{error}</p>;
  }

  if (turno === null) {
    return <p className="text-slate-600">Cargando turno...</p>;
  }

  return (
    <section className="max-w-xl">
      {<Link to="/turnos" className="text-sm font-bold text-orange-700 underline">
        ← Todos los Turnos
      </Link>}
      <h2 className="mt-3 text-2xl font-bold">{turno.cancha}</h2>
      <p>Hora: {turno.hora}</p>
      <p>Precio: {formatearPrecio(turno.precio)}</p>
      {errorReserva ? (
        <p className="font-bold text-red-600">{errorReserva}</p>
      ) : (
        <FormularioReserva onReservar={confirmar} deshabilitado={turno.disponible === false}/>
      )}
    </section>
  );
}

export default DetalleClase;
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import FormularioReserva from "../components/FormularioReserva.jsx";
import { crearReserva } from "../services/reservasService.js";
import { obtenerTurno } from "../services/turnosService.js";
import { formatearPrecio } from "../utils/formato.js";
import { mensajeDeError } from "../utils/errores.js";

export default function DetalleTurno() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [turno, setTurno] = useState(null);
  const [error, setError] = useState("");
  const [errorReserva, setErrorReserva] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        setTurno(await obtenerTurno(id));
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, [id]);

  async function reservar(datos) {
    setErrorReserva("");
    try {
      await crearReserva({ ...datos, turno_id: turno.id });
      navigate("/mis-reservas");
      return true;
    } catch (falla) {
      setErrorReserva(mensajeDeError(falla));
      return false;
    }
  }

  if (error) {
    return <p className="font-bold text-red-300">{error}</p>;
  }

  if (turno === null) {
    return <p className="text-slate-400">Cargando turno...</p>;
  }

  return (
    <section className="mx-auto max-w-md">
      <Link to="/turnos" className="text-sm font-semibold text-lime-300 underline">
        ← Todos los turnos
      </Link>
      <h2 className="mt-3 text-2xl font-bold text-white">{turno.cancha}</h2>
      <p className="text-slate-300">Hora: {turno.hora}</p>
      <p className="mb-6 text-lg font-semibold">Precio: {formatearPrecio(turno.precio)}</p>
      {errorReserva && <p className="mb-4 font-bold text-red-300">{errorReserva}</p>}
      <FormularioReserva onReservar={reservar} deshabilitado={!turno.disponible} />
    </section>
  );
}

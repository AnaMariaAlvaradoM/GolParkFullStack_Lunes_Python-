import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import FormularioReserva from "../components/FormularioReserva.jsx";
import { obtenerTurno } from "../services/turnosService.js";
import { crearReserva } from "../services/reservasService.js";
import { formatearPrecio } from "../utils/formato.js";
import { mensajeDeError } from "../utils/errores.js";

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
        setError(mensajeDeError(falla));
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
        setErrorReserva(mensajeDeError(falla));
    }
  }

  if (error) {
    return <p className="rounded-xl border border-red-200 bg-red-50 p-5 font-semibold text-red-800" role="alert">{error}</p>;
  }

  if (turno === null) {
    return <p className="rounded-xl border border-emerald-100 bg-white p-5 font-semibold text-slate-600" role="status">Cargando turno...</p>;
  }

  return (
    <section className="mx-auto grid max-w-5xl items-start gap-6 md:grid-cols-[0.85fr_1fr]">
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
        <Link to="/turnos" className="inline-flex items-center gap-2 text-sm font-extrabold text-emerald-700 no-underline hover:text-emerald-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber-500">← Todos los turnos</Link>
        <div className="border-t border-emerald-50 py-4 text-slate-600">
          <p className="mb-0 mt-0 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.13em] text-emerald-700">
            <span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />
            DETALLE DEL TURNO
          </p>                   
        </div>
        <h2 className="mb-2 text-3xl font-semibold tracking-tight text-emerald-950">{turno.cancha}</h2>
        <div className="border-t border-emerald-50 py-4 text-slate-600">
          <p className="m-0 font-bold text-slate-800">Hora: {turno.hora}</p>
        </div>
        <div className="border-t border-emerald-50 py-4 text-slate-600">
          <p className="m-0 font-bold text-emerald-950">Precio: {formatearPrecio(turno.precio)}</p>
        </div>
      </div>
      {errorReserva ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-5 font-semibold text-red-800" role="alert">{errorReserva}</p>
      ) : (
        <FormularioReserva onReservar={confirmar} deshabilitado={turno.disponible === false}/>
      )}
    </section>
  );
}

export default DetalleClase;
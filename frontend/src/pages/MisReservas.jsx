import { useEffect, useState } from "react";
import { listarReservas } from "../services/reservasService.js";
import { mensajeDeError } from "../utils/errores.js";

function MisReservas() {
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await listarReservas();
        setReservas(datos);
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, []);

  if (error) {
    return <p className="rounded-xl border border-red-200 bg-red-50 p-5 font-semibold text-red-800" role="alert">{error}</p>;
  }

  if (reservas === null) {
    return <p className="rounded-xl border border-emerald-100 bg-white p-5 font-semibold text-slate-600" role="status">Cargando reservas...</p>;
  }

  return (
    <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.13em] text-emerald-700"><span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />TU ACTIVIDAD</p>
      <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-emerald-950">Mis reservas</h2>
      {reservas.length === 0 ? (
        <p className="rounded-xl border border-dashed border-emerald-200 bg-stone-50 p-6 text-center text-slate-600">Aún no tienes reservas.</p>
      ) : (
        <ul className="m-0 grid list-none gap-3 p-0">
          {reservas.map((reserva) => (
            <li className="rounded-xl border border-emerald-50 bg-stone-50 p-4 font-semibold text-slate-800" key={reserva.id}>
              {reserva.cancha} · {reserva.hora} · {reserva.equipo}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MisReservas;
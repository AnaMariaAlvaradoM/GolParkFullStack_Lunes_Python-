import { useEffect, useState } from "react";
import ListaTurnos from "../components/ListaTurnos.jsx";
import { useNavigate } from "react-router";
import { listarTurnos } from "../services/turnosService.js";
import { mensajeDeError } from "../utils/errores.js";

function Turnos() {
  const [turnos, setTurnos] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate()

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await listarTurnos();
        setTurnos(datos);
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, []);

  if (error) {
    return <p className="rounded-xl border border-red-200 bg-red-50 p-5 font-semibold text-red-800" role="alert">{error}</p>;
  }

  if (turnos === null) {
    return <p className="rounded-xl border border-emerald-100 bg-white p-5 font-semibold text-slate-600" role="status">Cargando turnos...</p>;
  }

  return ( 
    <section>
      <div className="mb-6">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.13em] text-emerald-700"><span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />ENCUENTRA TU HORARIO</p>
          <h2 className="m-0 text-[clamp(26px,4vw,34px)] font-extrabold leading-tight tracking-tight text-slate-900">Turnos de hoy</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-600">Elige un espacio y reserva para tu próximo partido.</p>
        </div>
      </div>
      <ListaTurnos turnos={turnos} onReservar={(id) => navigate (`/turnos/${id}`)} />
    </section>
  );
}
export default Turnos;
import { useState } from "react";
import { validarReserva } from "../utils/validaciones.js";

function FormularioReserva({ onReservar, deshabilitado = false}) {
  const [equipo, setEquipo] = useState("");
  const [celular, setCelular] = useState("");
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState ("");

  async function enviar(evento) {
    evento.preventDefault();
    const encontrados = validarReserva({ equipo, celular });
    setErrores(encontrados);
    setMensaje("");

    if (Object.keys(encontrados).length > 0) {
      return;
    }
    const reservado = await onReservar({ equipo, celular })
    if (reservado === true) {
        setEquipo("");
        setCelular("");
        setErrores({})
        setMensaje(`¡Turno reservado!`);
    }
}

  return (
    <form onSubmit={enviar} noValidate className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="mb-1 text-2xl font-extrabold tracking-tight text-emerald-950">Reserva tu turno</h2>
      <p className="mb-5 text-sm leading-relaxed text-slate-600">Completa los datos de tu equipo para asegurar este horario.</p>
      {mensaje && <p className="mt-3 rounded-lg bg-emerald-50 p-3 font-semibold text-emerald-800" role="status">{mensaje}</p>}

      <label htmlFor="equipo" className="mt-4 block text-sm font-bold text-slate-800">
        Nombre del equipo
      </label>
      <input
        id="equipo"
        type="text"
        value={equipo}
        onChange={(evento) => setEquipo(evento.target.value)}
        className="mt-2 min-h-[46px] w-full rounded-[10px] border border-emerald-100 bg-stone-50 px-3 py-2 text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
      />
      {errores.equipo && <p className="mt-1.5 text-[13px] text-red-700" role="alert">{errores.equipo}</p>}

      <label htmlFor="celular" className="mt-4 block text-sm font-bold text-slate-800">
        Celular
      </label>
      <input
        id="celular"
        type="tel"
        value={celular}
        onChange={(evento) => setCelular(evento.target.value)}
        className="mt-2 min-h-[46px] w-full rounded-[10px] border border-emerald-100 bg-stone-50 px-3 py-2 text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
      />
      {errores.celular && <p className="mt-1.5 text-[13px] text-red-700" role="alert">{errores.celular}</p>}

      <button
        type="submit"
        disabled= {deshabilitado}
        className="mt-5 min-h-12 w-full rounded-[10px] bg-emerald-950 font-extrabold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {deshabilitado ? "Ocupado" : "Reservar"}
      </button>
    </form>
  );
}

export default FormularioReserva;
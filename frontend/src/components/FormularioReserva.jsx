import { useState } from "react";
import { validarReserva } from "../utils/validaciones.js";

export default function FormularioReserva({ onReservar, deshabilitado = false }) {
  const [equipo, setEquipo] = useState("");
  const [celular, setCelular] = useState("");
  const [errores, setErrores] = useState({});
  const [confirmado, setConfirmado] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    setConfirmado(false);
    const encontrados = validarReserva({ equipo, celular });
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) {
      return;
    }
    const resultado = await onReservar({ equipo, celular });
    if (resultado === true) {
      setEquipo("");
      setCelular("");
      setConfirmado(true);
    }
  }

  const estiloCampo =
    "mt-1 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-slate-100 focus:border-lime-400 focus:outline-none";

  return (
    <form
      onSubmit={enviar}
      noValidate
      className="flex flex-col gap-4 rounded-xl border border-slate-700 bg-slate-800 p-5"
    >
      {confirmado && <p className="font-bold text-lime-300">¡Turno reservado!</p>}

      <div>
        <label className="block font-semibold text-slate-200">
          Nombre del equipo
          <input
            value={equipo}
            onChange={(evento) => setEquipo(evento.target.value)}
            className={estiloCampo}
          />
        </label>
        {errores.equipo && <p className="mt-1 text-sm text-red-300">{errores.equipo}</p>}
      </div>

      <div>
        <label className="block font-semibold text-slate-200">
          Celular
          <input
            type="tel"
            value={celular}
            onChange={(evento) => setCelular(evento.target.value)}
            className={estiloCampo}
          />
        </label>
        {errores.celular && <p className="mt-1 text-sm text-red-300">{errores.celular}</p>}
      </div>

      <button
        type="submit"
        disabled={deshabilitado}
        className="rounded-lg bg-lime-400 px-4 py-2 font-bold text-slate-900 transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
      >
        {deshabilitado ? "Ocupado" : "Reservar"}
      </button>
    </form>
  );
}

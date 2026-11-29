import { formatearPrecio } from "../utils/formato.js";

function TarjetaTurno({ turno, onReservar}) {
  return (
    <article className="relative overflow-hidden rounded-[18px] border border-emerald-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
      <span className="absolute inset-y-0 left-0 w-1 bg-emerald-600" aria-hidden="true" />
      <h3 className="mb-5 text-xl font-extrabold tracking-tight text-emerald-950">{turno.cancha}</h3>
      <div className="grid gap-3 text-sm text-slate-500">
        <p className="m-0 font-semibold text-slate-700">Hora: {turno.hora}</p>
        <p className="m-0 font-semibold text-slate-700">Precio: {formatearPrecio(turno.precio)}</p>
      </div>
      <span className={`mt-5 inline-flex items-center gap-2 text-xs font-extrabold ${turno.disponible === false ? "text-slate-500" : "text-emerald-700"}`}>
        <span className={`size-[7px] rounded-full ${turno.disponible === false ? "bg-slate-400" : "bg-emerald-600"}`} aria-hidden="true" />
        {turno.disponible ? "Disponible" : "Ocupado"}
      </span>
      <button
        type="button"
        disabled={turno.disponible === false}
        onClick={() => onReservar(turno.id)}
        className="mt-4 min-h-11 w-full rounded-[10px] bg-emerald-950 font-extrabold text-white transition hover:-translate-y-px hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
      >
        {turno.disponible ? "Reservar" : "Ocupado"}
      </button>
    </article>
  );
}

export default TarjetaTurno;
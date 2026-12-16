export default function ListaReservas({ reservas, onCancelar }) {
  if (reservas.length === 0) {
    return <p className="text-slate-400">Aún no tienes reservas.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {reservas.map((reserva) => (
        <li
          key={reserva.id}
          className="flex flex-col gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>
            {reserva.cancha} · {reserva.hora} · {reserva.equipo}
          </span>
          <button
            type="button"
            onClick={() => onCancelar(reserva.id)}
            className="rounded-lg border border-red-400 px-3 py-1 text-sm font-bold text-red-300 hover:bg-red-500/10"
          >
            Cancelar
          </button>
        </li>
      ))}
    </ul>
  );
}

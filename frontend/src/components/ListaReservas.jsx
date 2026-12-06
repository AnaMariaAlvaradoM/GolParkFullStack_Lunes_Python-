export default function ListaReservas({ reservas }) {
  if (reservas.length === 0) {
    return <p className="text-slate-400">Aún no tienes reservas.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {reservas.map((reserva) => (
        <li key={reserva.id} className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3">
          {reserva.cancha} · {reserva.hora} · {reserva.equipo}
        </li>
      ))}
    </ul>
  );
}

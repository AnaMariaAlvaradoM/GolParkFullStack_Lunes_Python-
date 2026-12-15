function ListaReservas({ reservas = [] }) {
  if (reservas.length === 0) {
    return <p className="text-slate-600">Aún no tienes reservas.</p>;
  }

  return (
    <ul className="list-disc pl-5">
      {reservas.map((reserva) => (
        <li key={reserva.id}>
          {reserva.cancha} · {reserva.hora} · {reserva.equipo}
        </li>
      ))}
    </ul>
  );
}

export default ListaReservas;

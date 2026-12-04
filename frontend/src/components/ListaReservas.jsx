function ListaReservas({ reservas, onCancelar }) {
  return (
    <section className="rounded-xl bg-white p-4 shadow-md sm:p-5">
      <h2 className="mb-3 text-xl font-bold text-[#146c43]">Mis reservas ({reservas.length})</h2>
      {reservas.length === 0 ? (
        <p className="text-[#6b7570]">Aún no tienes reservas.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {reservas.map((reserva) => (
            <li
              key={reserva.id}
              className="flex flex-col gap-2 rounded-lg border-l-4 border-[#2fb36d] bg-[#f1f5f2] px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
            >
              <span>{reserva.cancha} · {reserva.hora} · {reserva.equipo}</span>
              {onCancelar && (
                <button
                  type="button"
                  onClick={() => onCancelar(reserva.id)}
                  className="cursor-pointer rounded-lg border border-red-600 px-3 py-1 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                >
                  Cancelar
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaReservas;
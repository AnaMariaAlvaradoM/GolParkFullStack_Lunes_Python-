
function ListaReservas({ reservas, onCancelar }) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-green-950">
        Mis reservas ({reservas.length})
      </h2>

      {reservas.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="font-semibold text-slate-700">
            Aún no tienes reservas.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Cuando reserves un turno, aparecerá aquí.
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {reservas.map((reserva) => (
            <li
              key={reserva.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-green-900">
                  {reserva.cancha}
                </h3>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                  Reservada
                </span>
              </div>

              <div className="space-y-3 text-sm text-slate-600">
                <p className="flex items-center gap-3">
                  <span className="text-lg">🕒</span>
                  <span>
                    <strong className="text-slate-800">Hora:</strong>{" "}
                    {reserva.hora}
                  </span>
                </p>

                <p className="flex items-center gap-3">
                  <span className="text-lg">⚽</span>
                  <span>
                    <strong className="text-slate-800">Equipo:</strong>{" "}
                    {reserva.equipo}
                  </span>
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onCancelar(reserva.id)}
                  className="w-full rounded-lg border border-red-600 px-4 py-3 font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                >
                  Cancelar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaReservas;

  function MisReservas({ reservas, onCancelar }) {  
    return (
      <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-emerald-950">Mis reservas</h2>
      {reservas.length === 0 ? (
          <p className="rounded-xl border border-dashed border-emerald-200 bg-stone-50 p-6 text-center text-slate-600">Aún no tienes reservas.</p>
      ) : (
          <ul className="m-0 grid list-none gap-3 p-0">
          {reservas.map((reserva) => (
              <li className="rounded-xl border border-emerald-50 bg-stone-50 p-4 font-semibold text-slate-800" key={reserva.id}>
              {reserva.cancha} · {reserva.hora} · {reserva.equipo}
              <div classname="border-t border-emerald-50 py-4 text-slate-600">
              <button
                type="button"
                onClick={() => onCancelar(reserva.id)} 
                className="rounded-md border border-red-600 px-3 py-1 text-sm font-bold text-red-600 hover:bg-red-50"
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

export default MisReservas;
  function MisReservas({ reservas }) {  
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
            </li>
          ))}
        </ul>
      )}
    </section>
  );

}

export default MisReservas;
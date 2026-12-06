import TarjetaTurno from "./TarjetaTurno.jsx";

function ListaTurnos({ turnos, onReservar }) {
  return (
    <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,245px),1fr))] gap-4" aria-label="Horarios disponibles">
      {turnos.map((turno) => (
        <TarjetaTurno key={turno.id} turno={turno} onReservar={onReservar}/>
      ))}
    </section>
  );
}

export default ListaTurnos;
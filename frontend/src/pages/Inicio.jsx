import { Link } from "react-router";

export default function Inicio() {
  return (
    <section className="py-10 text-center">
      <h2 className="mb-3 text-3xl font-bold text-white">Reserva tu cancha en segundos</h2>
      <p className="mb-6 text-slate-300">Mira los turnos de hoy y aparta tu cancha antes de que se ocupe.</p>
      <Link
        to="/turnos"
        className="rounded-lg bg-lime-400 px-5 py-3 font-bold text-slate-900 hover:bg-lime-300"
      >
        Ver los turnos
      </Link>
    </section>
  );
}

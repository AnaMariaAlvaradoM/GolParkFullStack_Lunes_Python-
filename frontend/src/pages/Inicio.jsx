import { Link } from "react-router";

function Inicio() {
  return (
    <section className="relative isolate grid min-h-[360px] overflow-hidden rounded-[28px] bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-700 px-6 py-10 text-white shadow-xl shadow-emerald-950/15 sm:px-12 sm:py-16">
      <span className="pointer-events-none absolute -right-20 -top-32 size-[360px] rounded-full border border-white/15" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-6 -bottom-56 size-[280px] rounded-full border border-white/15" aria-hidden="true" />
      <div className="relative z-10 max-w-2xl self-center">
        <p className="mb-4 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.13em] text-lime-300">
          <span className="size-2 rounded-full bg-lime-300 shadow-[0_0_0_4px_rgba(196,240,92,0.15)]" aria-hidden="true" />
          TU PRÓXIMO PARTIDO EMPIEZA AQUÍ
        </p>
        <h2 className="m-0 text-[clamp(38px,6vw,64px)] font-extrabold leading-[1.02] tracking-[-0.055em]">Reserva tu cancha en segundos</h2>
        <p className="my-5 max-w-lg text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
          Reúne a tu equipo, elige el horario y prepárate para jugar en GolPark.
        </p>
        <Link to="/turnos" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-lime-300 px-6 font-extrabold text-emerald-950 shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
          Ver los turnos
        </Link>
      </div>
    </section>
  );
}

export default Inicio;
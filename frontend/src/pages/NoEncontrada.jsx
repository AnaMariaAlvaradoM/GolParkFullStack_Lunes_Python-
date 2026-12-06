import { Link } from "react-router";

function NoEncontrada() {
  return (
    <section className="rounded-2xl border border-emerald-100 bg-white px-5 py-12 text-center shadow-sm sm:py-20">
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.13em] text-emerald-700"><span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />FUERA DE JUEGO</p>
      <h2 className="mb-3 text-[clamp(28px,5vw,40px)] font-extrabold tracking-tight text-emerald-950">Página no encontrada</h2>
      <p className="mb-6 text-slate-600">La página que buscas no está disponible.</p>
      <Link to="/" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-950 px-6 font-extrabold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500">Volver al inicio</Link>
    </section>
  );
}

export default NoEncontrada;
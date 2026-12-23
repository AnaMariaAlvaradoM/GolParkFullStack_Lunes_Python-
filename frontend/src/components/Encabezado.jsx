import { Link, NavLink } from "react-router";
import { useSesion } from "../context/SesionContext";

function turnoEnlace({ isActive }) {
  return isActive ? "font-bold text-white" : "hover:text-white";
}

function Encabezado() {
  const { usuario, cerrarSesion } = useSesion();
  return (
    <header className="bg-emerald-950 text-white shadow-lg shadow-emerald-950/15">
      <div className="mx-auto flex w-[calc(100%-2rem)] max-w-6xl flex-col gap-3 py-4 sm:min-h-[78px] sm:w-[calc(100%-3rem)] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-0">
        <Link className="flex items-center gap-3 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300" to="/" aria-label="GolPark, inicio">
          <span className="grid size-[42px] shrink-0 place-items-center rounded-xl border border-white/20 bg-lime-300 text-lg font-black tracking-tighter text-emerald-950" aria-hidden="true">GP</span>
          <span className="grid gap-px">
            <h1 className="m-0 text-[22px] font-extrabold tracking-tight">GolPark</h1>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-white/70">Fútbol 5 · Canchas sintéticas</span>
          </span>
        </Link>
          <nav className="flex gap-1 overflow-x-auto sm:items-center" aria-label="Navegación principal">
            <NavLink 
            to="/" end 
            className="whitespace-nowrap rounded-full border border-transparent px-3 py-2 text-[13px] font-semibold text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 aria-[current=page]:border-lime-300/30 aria-[current=page]:bg-lime-300/10 aria-[current=page]:text-lime-300 sm:text-sm">Inicio</NavLink>
            <NavLink 
            to="/turnos" 
            className="whitespace-nowrap rounded-full border border-transparent px-3 py-2 text-[13px] font-semibold text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 aria-[current=page]:border-lime-300/30 aria-[current=page]:bg-lime-300/10 aria-[current=page]:text-lime-300 sm:text-sm">Turnos</NavLink>
            <NavLink 
            to="/mis-reservas" 
            className="whitespace-nowrap rounded-full border border-transparent px-3 py-2 text-[13px] font-semibold text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 aria-[current=page]:border-lime-300/30 aria-[current=page]:bg-lime-300/10 aria-[current=page]:text-lime-300 sm:text-sm">Mis reservas</NavLink>
            {usuario ? (
              <>
                <span>Hola, {usuario.nombre.split(" ")[0]} </span>
                <button type="button" onClick={cerrarSesion} className="rounded-md border border-white/40 px-3 py-0 hover:bg-white/10">
                  Salir
                </button>
              </>
            ) : (
              <NavLink to="/login" className={turnoEnlace}>Ingresar</NavLink>
            )}        
          </nav>
      </div>
    </header>
  );
}

export default Encabezado;
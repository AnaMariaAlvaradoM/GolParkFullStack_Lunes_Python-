import { NavLink } from "react-router";
import { useSesion } from "../context/SesionContext.jsx";

function claseEnlace({ isActive }) {
  return isActive ? "text-lime-300 underline underline-offset-4" : "hover:text-lime-300";
}

export default function Encabezado() {
  const { usuario, cerrarSesion } = useSesion();

  return (
    <header className="flex flex-col items-center gap-4 border-b border-lime-400/30 bg-slate-950 px-4 py-6 sm:flex-row sm:justify-between sm:px-8">
      <div className="text-center sm:text-left">
        <div className="flex items-center justify-center gap-3 sm:justify-start">
          <span className="text-4xl" aria-hidden="true">⚽</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-lime-400">GolPark</h1>
        </div>
        <p className="mt-1 text-slate-300">Reserva tu cancha de fútbol 5</p>
      </div>
      <nav className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
        <NavLink to="/" end className={claseEnlace}>Inicio</NavLink>
        <NavLink to="/turnos" className={claseEnlace}>Turnos</NavLink>
        <NavLink to="/mis-reservas" className={claseEnlace}>Mis reservas</NavLink>
        {usuario ? (
          <>
            <span className="text-slate-200">Hola, {usuario.nombre.split(" ")[0]}</span>
            <button
              type="button"
              onClick={cerrarSesion}
              className="rounded-lg border border-slate-500 px-3 py-1 hover:bg-slate-800"
            >
              Salir
            </button>
          </>
        ) : (
          <NavLink to="/login" className={claseEnlace}>Ingresar</NavLink>
        )}
      </nav>
    </header>
  );
}

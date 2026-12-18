import { NavLink } from "react-router";
import { useSesion } from "../context/SesionContext.jsx";

function claseEnlace({ isActive }) {
  return isActive
    ? "rounded-full bg-white px-4 py-1 text-[#146c43]"
    : "rounded-full px-4 py-1 hover:text-[#b6f0cf]";
}

function Encabezado() {
  const { usuario, cerrarSesion } = useSesion();

  return (
    <header className="bg-[#146c43] px-4 py-5 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">GolPark</h1>
          <p className="text-sm sm:text-base">Canchas sintéticas de fútbol 5 · Turnos de hoy</p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
          <NavLink to="/" end className={claseEnlace}>Inicio</NavLink>
          <NavLink to="/turnos" className={claseEnlace}>Turnos</NavLink>
          <NavLink to="/mis-reservas" className={claseEnlace}>Mis reservas</NavLink>
          {usuario ? (
            <>
              <span className="px-2">Hola, {usuario.nombre.split(" ")[0]}</span>
              <button
                type="button"
                onClick={cerrarSesion}
                className="rounded-full border border-white/60 px-4 py-1 hover:bg-white/10"
              >
                Salir
              </button>
            </>
          ) : (
            <NavLink to="/login" className={claseEnlace}>Ingresar</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Encabezado;
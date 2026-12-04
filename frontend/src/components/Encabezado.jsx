import { NavLink } from "react-router";

function claseEnlace({ isActive }) {
  return isActive
    ? "rounded-full bg-white px-4 py-1 text-[#146c43]"
    : "rounded-full px-4 py-1 hover:text-[#b6f0cf]";
}

function Encabezado() {
  return (
    <header className="bg-[#146c43] px-4 py-5 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">GolPark</h1>
          <p className="text-sm sm:text-base">Canchas sintéticas de fútbol 5 · Turnos de hoy</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-2 text-sm font-semibold">
          <NavLink to="/" end className={claseEnlace}>Inicio</NavLink>
          <NavLink to="/turnos" className={claseEnlace}>Turnos</NavLink>
          <NavLink to="/mis-reservas" className={claseEnlace}>Mis reservas</NavLink>
          <NavLink to="/login" className={claseEnlace}>Ingresar</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Encabezado;
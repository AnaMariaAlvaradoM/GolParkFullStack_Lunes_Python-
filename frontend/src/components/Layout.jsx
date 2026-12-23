import { Outlet } from "react-router";
import Encabezado from "./Encabezado.jsx";
import PiePagina from "./PiePagina.jsx";

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-lime-50 via-stone-50 to-white text-slate-900">
      <Encabezado />
      <main className="mx-auto w-[calc(100%-2rem)] max-w-6xl flex-1 py-7 sm:w-[calc(100%-3rem)] sm:py-10">
        <Outlet />
      </main>
      <PiePagina />
    </div>
  );
}

export default Layout;
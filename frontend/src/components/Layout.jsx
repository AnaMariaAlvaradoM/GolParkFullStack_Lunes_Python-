import { Outlet } from "react-router";
import Encabezado from "./Encabezado.jsx";
import PiePagina from "./PiePagina.jsx";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-900 text-slate-100">
      <Encabezado />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <PiePagina />
    </div>
  );
}

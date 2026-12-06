import { useEffect, useState } from "react";
import ListaReservas from "../components/ListaReservas.jsx";
import { listarReservas } from "../services/reservasService.js";
import { mensajeDeError } from "../utils/errores.js";

export default function MisReservas() {
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        setReservas(await listarReservas());
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, []);

  if (error) {
    return <p className="font-bold text-red-300">{error}</p>;
  }

  if (reservas === null) {
    return <p className="text-slate-400">Cargando reservas...</p>;
  }

  return (
    <section className="mx-auto max-w-md">
      <h2 className="mb-6 text-2xl font-bold text-white">Mis reservas</h2>
      <ListaReservas reservas={reservas} />
    </section>
  );
}

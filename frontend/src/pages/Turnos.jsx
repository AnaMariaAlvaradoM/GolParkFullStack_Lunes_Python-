import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import ListaTurnos from "../components/ListaTurnos.jsx";
import { listarTurnos } from "../services/turnosService.js";
import { mensajeDeError } from "../utils/errores.js";

export default function Turnos() {
  const navigate = useNavigate();
  const [turnos, setTurnos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        setTurnos(await listarTurnos());
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, []);

  if (error) {
    return <p className="font-bold text-red-300">{error}</p>;
  }

  if (turnos === null) {
    return <p className="text-slate-400">Cargando turnos...</p>;
  }

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-white">Turnos de hoy</h2>
      <ListaTurnos turnos={turnos} onReservar={(id) => navigate(`/turnos/${id}`)} />
    </section>
  );
}

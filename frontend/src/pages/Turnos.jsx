import { useEffect, useState } from "react";
import ListaTurnos from "../components/ListaTurnos.jsx";
import { useNavigate } from "react-router";
import { listarTurnos } from "../services/turnosService.js";

function Turnos() {
  const [turnos, setTurnos] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate()

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await listarTurnos();
        setTurnos(datos);
      } catch {
        setError("No pudimos conectar con el servidor. Intenta más tarde.");
      }
    }
    cargar();
  }, []);

  if (error) {
    return <p className="font-bold text-red-600">{error}</p>;
  }

  if (turnos === null) {
    return <p className="text-slate-600">Cargando turnos...</p>;
  }

  return ( 
    <section>
      <h2 className="mb-4 text-xl font-bold">Turnos de hoy</h2>
      <ListaTurnos turnos={turnos} onReservar={(id) => navigate (`/turnos/${id}`)} />
    </section>
  );
}
export default Turnos;
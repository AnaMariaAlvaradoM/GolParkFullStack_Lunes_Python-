import { useEffect, useState } from "react";
import ListaReservas from "../components/ListaReservas.jsx";
import { cancelarReserva, listarReservas } from "../services/reservasService.js";
import { mensajeDeError } from "../utils/errores.js";

function MisReservas() {
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await listarReservas();
        setReservas(datos);
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, []);

  async function cancelar(id) {
    setError("");
    try {
      await cancelarReserva(id);
      setReservas((actuales) => actuales.filter((reserva) => reserva.id !== id));
    } catch (falla) {
      setError(mensajeDeError(falla));
    }
  }

  if (reservas === null && !error) {
    return <p className="text-center text-[#6b7570]">Cargando reservas...</p>;
  }

  return (
    <section className="mx-auto w-full max-w-2xl">
      <h2 className="mb-4 text-center text-2xl font-bold">Mis reservas</h2>
      {error && <p className="mb-4 text-center font-bold text-red-600">{error}</p>}
      {reservas !== null && <ListaReservas reservas={reservas} onCancelar={cancelar} />}
    </section>
  );
}

export default MisReservas;
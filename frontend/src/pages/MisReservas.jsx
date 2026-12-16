import { useEffect, useState } from "react";
import ListaReservas from "../components/ListaReservas.jsx";
import { cancelarReserva, listarReservas } from "../services/reservasService.js";
import { mensajeDeError } from "../utils/errores.js";

export default function MisReservas() {
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState("");
  const [errorCancelar, setErrorCancelar] = useState("");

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

  // Primero el servidor, después la pantalla: solo se quita si la API confirmó.
  async function cancelar(id) {
    setErrorCancelar("");
    try {
      await cancelarReserva(id);
      setReservas((actuales) => actuales.filter((reserva) => reserva.id !== id));
    } catch (falla) {
      setErrorCancelar(mensajeDeError(falla));
    }
  }

  if (error) {
    return <p className="font-bold text-red-300">{error}</p>;
  }

  if (reservas === null) {
    return <p className="text-slate-400">Cargando reservas...</p>;
  }

  return (
    <section className="mx-auto max-w-md">
      <h2 className="mb-6 text-2xl font-bold text-white">Mis reservas</h2>
      {errorCancelar && <p className="mb-4 font-bold text-red-300">{errorCancelar}</p>}
      <ListaReservas reservas={reservas} onCancelar={cancelar} />
    </section>
  );
}

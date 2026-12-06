
import { useEffect, useState } from "react";
import { listarReservas, cancelarReserva } from "../services/reservasService.js";
import ListaReservas from "../components/ListaReservas.jsx";
import { mensajeDeError } from "../utils/errores.js";

function MisReservas() {
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await listarReservas();
        setReservas(datos);
      } catch (error) {
        setError(mensajeDeError(error));
      }
    }

    cargar();
  }, []);

  async function cancelar(id) {
    try {
      await cancelarReserva(id);

      setReservas((actuales) =>
        actuales.filter((reserva) => reserva.id !== id)
      );

      setError("");
    } catch (falla) {
      setError(mensajeDeError(falla));
    }
  }

  if (reservas === null) {
    return (
      <div className="mx-auto max-w-6xl py-6">
        {error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 p-4 font-semibold text-red-700">
            {error}
          </p>
        ) : (
          <p className="rounded-lg bg-white p-4 text-slate-600 shadow-sm">
            Cargando reservas...
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl py-6">
      <div className="mb-6 border-b border-green-200 pb-4">
        <h2 className="text-3xl font-extrabold text-green-900">
          Mis reservas
        </h2>

        <p className="mt-2 text-slate-600">
          Consulta los turnos que has reservado con tu equipo.
        </p>
      </div>

      {error && (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 font-semibold text-red-700">
          {error}
        </p>
      )}

      <ListaReservas 
        reservas={reservas} 
        onCancelar={cancelar} 
      />
    </section>
  );
}

export default MisReservas;

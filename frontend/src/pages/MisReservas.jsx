import { useEffect, useState } from "react";
import { cancelarReserva, listarReservas } from "../services/reservasService.js";
import ListaReservas from "../components/ListaReservas.jsx";
import { mensajeDeError } from "../utils/errores.js";

export default function MisReservas() {
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    listarReservas()
      .then((datos) => {
        setReservas(datos);
        setCargando(false);
      })
      .catch((error) => {
        setError(mensajeDeError(error));
        setCargando(false);
      });
  }, []);

  const handleCancelar = async (id) => {
    setError(null);
    try {
      await cancelarReserva(id);
      setReservas((actuales) => actuales.filter((reserva) => reserva.id !== id));
    } catch (error) {
      setError(mensajeDeError(error));
    }
  };

  if (cargando) {
    return (
      <div className="text-center py-12 text-gray-500 font-medium">
        <p>Cargando reservas...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Mis reservas</h2>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-center font-medium">
          <p>{error}</p>
        </div>
      )}
      <ListaReservas reservas={reservas} onCancelar={handleCancelar} />
    </div>
  );
}

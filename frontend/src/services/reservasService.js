import { cliente } from "../api/cliente.js";

const API = cliente;

export async function crearReserva(reserva) {
  const respuesta = await API.post(`/reservas`, reserva);
  return respuesta.data;
}

export async function listarReservas() {
  const respuesta = await API.get(`/reservas`);
  return respuesta.data;
}

export async function cancelarReserva(id) {
  const respuesta = await API.delete(`/reservas/${id}`);
  return respuesta.data;
}
import { cliente } from "../api/cliente.js";

export async function iniciarSesion(correo, contrasena) {
  const formulario = new URLSearchParams({ username: correo, password: contrasena });
  const respuesta = await cliente.post("/auth/token", formulario);
  return respuesta.data.access_token;
}

export async function obtenerPerfil(token) {
  const respuesta = await cliente.get("/auth/yo", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return respuesta.data;
}

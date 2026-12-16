export function mensajeDeError(error) {
  if (!error.response) {
    return "No pudimos conectar con el servidor. Intenta más tarde.";
  }
  const estado = error.response.status;
  const detalle = error.response.data?.detail;
  if (estado === 401) {
    return detalle || "Correo o contraseña incorrectos.";
  }
  if (estado === 404) {
    return detalle || "Ese turno no existe.";
  }
  if (estado === 409) {
    return detalle;
  }
  return "Ocurrió un error inesperado. Intenta de nuevo.";
}

// Convierte un error de Axios en un mensaje para la persona.
export function mensajeDeError(falla) {
  if (!falla.response) {
    return "No pudimos conectar con el servidor. Intenta más tarde.";
  }
  if (falla.response.status === 404) {
    return "Ese turno no existe.";
  }
  return falla.response.data?.detail ?? "Algo salió mal. Intenta de nuevo.";
}

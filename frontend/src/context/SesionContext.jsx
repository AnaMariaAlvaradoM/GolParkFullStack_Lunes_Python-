import { createContext, useContext, useEffect, useState } from "react";
import { iniciarSesion as pedirToken, obtenerPerfil } from "../services/authService.js";

const LLAVE_TOKEN = "golpark_token";

const SesionContext = createContext({
  usuario: null,
  iniciarSesion: async () => {},
  cerrarSesion: () => {},
});

export function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem(LLAVE_TOKEN);
    if (!token) return;
    obtenerPerfil(token)
      .then(setUsuario)
      .catch(() => localStorage.removeItem(LLAVE_TOKEN));
  }, []);

  async function iniciarSesion(correo, contrasena) {
    const token = await pedirToken(correo, contrasena);
    const perfil = await obtenerPerfil(token); 

    localStorage.setItem(LLAVE_TOKEN, token);
    setUsuario(perfil);
  }

  function cerrarSesion() {
    localStorage.removeItem(LLAVE_TOKEN);
    setUsuario(null);
  }

  return (
    <SesionContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </SesionContext.Provider>
  );
}

export function useSesion() {
  return useContext(SesionContext);
}
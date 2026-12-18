import { useState } from "react";
import { useNavigate } from "react-router";
import { useSesion } from "../context/SesionContext.jsx";
import { mensajeDeError } from "../utils/errores.js";

function Login() {
  const { iniciarSesion } = useSesion();
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");

  async function ingresar(evento) {
    evento.preventDefault();
    setError("");
    try {
      await iniciarSesion(correo, contrasena);
      navigate("/turnos");
    } catch (falla) {
      setError(mensajeDeError(falla));
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-xl bg-white p-5 shadow-md">
      <h2 className="mb-4 text-center text-2xl font-bold text-[#146c43]">Ingresar</h2>
      <form onSubmit={ingresar} className="flex flex-col gap-4">
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">
            {error}
          </p>
        )}
        <label className="flex flex-col gap-1 font-semibold">
          Correo
          <input
            type="email"
            autoComplete="email"
            required
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="rounded-lg border border-[#c7cfcb] px-3 py-2 font-normal focus:border-[#2fb36d] focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1 font-semibold">
          Contraseña
          <input
            type="password"
            autoComplete="current-password"
            required
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            className="rounded-lg border border-[#c7cfcb] px-3 py-2 font-normal focus:border-[#2fb36d] focus:outline-none"
          />
        </label>
        <button type="submit" className="rounded-lg bg-[#146c43] p-3 font-semibold text-white transition hover:bg-[#2fb36d]">
          Ingresar
        </button>
      </form>
    </section>
  );
}

export default Login;
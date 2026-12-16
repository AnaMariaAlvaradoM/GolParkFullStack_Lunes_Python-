import { useState } from "react";
import { useNavigate } from "react-router";
import { useSesion } from "../context/SesionContext.jsx";
import { mensajeDeError } from "../utils/errores.js";

export default function Login() {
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

  const estiloCampo =
    "mt-1 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 font-normal text-slate-100 focus:border-lime-400 focus:outline-none";

  return (
    <section className="mx-auto max-w-sm">
      <h2 className="mb-6 text-2xl font-bold text-white">Ingresar</h2>
      <form onSubmit={ingresar} className="flex flex-col gap-4 rounded-xl border border-slate-700 bg-slate-800 p-5">
        {error && <p role="alert" className="font-bold text-red-300">{error}</p>}
        <label className="block font-semibold text-slate-200">
          Correo
          <input
            type="email"
            autoComplete="email"
            value={correo}
            onChange={(evento) => setCorreo(evento.target.value)}
            className={estiloCampo}
          />
        </label>
        <label className="block font-semibold text-slate-200">
          Contraseña
          <input
            type="password"
            autoComplete="current-password"
            value={contrasena}
            onChange={(evento) => setContrasena(evento.target.value)}
            className={estiloCampo}
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-lime-400 px-4 py-2 font-bold text-slate-900 transition hover:bg-lime-300"
        >
          Ingresar
        </button>
      </form>
    </section>
  );
}

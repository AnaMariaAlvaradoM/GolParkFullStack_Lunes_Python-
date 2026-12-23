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
    <section className="mx-auto my-3 w-full max-w-md">
      <div>
        <h2 className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.13em] text-emerald-700"><span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />ACCESO A GOLPARK</h2>
      </div>
      <h3 className="mb-5 text-[32px] font-extrabold tracking-tight text-emerald-950">Ingresar</h3>
      <form onSubmit={ingresar} className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
        {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-3 font-semibold text-red-800">{error}</p>}
        <p className="mb-5 text-sm leading-relaxed text-slate-600">Ingresa tus datos para continuar.</p>
        <label className="mt-4 block text-sm font-bold text-slate-800">
          Correo
          <input 
          type="email" 
          autoComplete="email"
          required value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="mt-2 min-h-[46px] w-full rounded-[10px] border border-emerald-100 bg-stone-50 px-3 py-2 font-normal text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10" />
        </label>
        <label className="mt-4 block text-sm font-bold text-slate-800">
          Contraseña
          <input 
          type="password" 
          autoComplete="current-password"
          required value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          className="mt-2 min-h-[46px] w-full rounded-[10px] border border-emerald-100 bg-stone-50 px-3 py-2 font-normal text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10" />
        </label>
        <button 
        type="submit"
        className="mt-2 min-h-[46px] w-full rounded-[10px] border border-emerald-100 bg-emerald-600 hover:bg-emerald-800 px-3 py-2 font-normal text-slate-900 text-center outline-none "
        >
          Ingresar
        </button>
      </form>
    </section>
  );
}

export default Login;
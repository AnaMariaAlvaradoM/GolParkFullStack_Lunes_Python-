export default function Login() {
  const estiloCampo =
    "mt-1 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 font-normal text-slate-100";

  return (
    <section className="mx-auto max-w-sm">
      <h2 className="mb-6 text-2xl font-bold text-white">Ingresar</h2>
      <form className="flex flex-col gap-4 rounded-xl border border-slate-700 bg-slate-800 p-5">
        <label className="block font-semibold text-slate-200">
          Correo
          <input type="email" className={estiloCampo} />
        </label>
        <label className="block font-semibold text-slate-200">
          Contraseña
          <input type="password" className={estiloCampo} />
        </label>
        <button type="button" disabled className="rounded-lg bg-slate-600 px-4 py-2 font-bold text-slate-300">
          Ingresar (llega en el Módulo 2)
        </button>
      </form>
    </section>
  );
}

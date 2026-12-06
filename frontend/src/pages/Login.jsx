function Login() {
  return (
    <section className="mx-auto my-3 w-full max-w-md">
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.13em] text-emerald-700"><span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />ACCESO A GOLPARK</p>
      <h2 className="mb-5 text-[32px] font-extrabold tracking-tight text-emerald-950">Ingresar</h2>
      <form className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
        <p className="mb-5 text-sm leading-relaxed text-slate-600">Ingresa tus datos para continuar.</p>
        <label className="mt-4 block text-sm font-bold text-slate-800">
          Correo
          <input type="email" className="mt-2 min-h-[46px] w-full rounded-[10px] border border-emerald-100 bg-stone-50 px-3 py-2 font-normal text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10" />
        </label>
        <label className="mt-4 block text-sm font-bold text-slate-800">
          Contraseña
          <input type="password" className="mt-2 min-h-[46px] w-full rounded-[10px] border border-emerald-100 bg-stone-50 px-3 py-2 font-normal text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10" />
        </label>
      </form>
    </section>
  );
}

export default Login;
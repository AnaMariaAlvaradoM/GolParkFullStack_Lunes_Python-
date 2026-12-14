export default function Login() {
  return (
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Ingresar</h2>
      <form className="space-y-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <label className="text-sm font-semibold text-gray-700 flex flex-col gap-1">
          Correo
          <input
            type="email"
            name="correo"
            className="mt-1 px-3 py-2 border border-gray-300 rounded-lg"
          />
        </label>
        <label className="text-sm font-semibold text-gray-700 flex flex-col gap-1">
          Contraseña
          <input
            type="password"
            name="contrasena"
            className="mt-1 px-3 py-2 border border-gray-300 rounded-lg"
          />
        </label>
      </form>
    </div>
  );
}

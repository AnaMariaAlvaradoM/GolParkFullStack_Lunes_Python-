import { Link } from "react-router";

export default function NoEncontrada() {
  return (
    <section className="py-10 text-center">
      <h2 className="mb-3 text-2xl font-bold text-white">Página no encontrada</h2>
      <Link to="/" className="font-semibold text-lime-300 underline">
        Volver al inicio
      </Link>
    </section>
  );
}

import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="detail-card" aria-labelledby="error-404-heading">
      <span className="status-badge">ERROR 404</span>
      <h2 id="error-404-heading">Página no encontrada</h2>
      <p>La dirección ingresada no existe dentro de Pulso Abierto.</p>
      <Link to="/" className="btn btn-primary">
        Ir a la página principal
      </Link>
    </section>
  );
}

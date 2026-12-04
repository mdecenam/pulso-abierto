import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useFavoritesStore } from './store/useFavoritesStore';
import { HomePage } from './pages/HomePage';
import { DetailPage } from './pages/DetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  // Selector específico: el encabezado solo se suscribe a la cantidad derivada de favoritos
  const favoritesCount = useFavoritesStore((state) => state.favoriteIds.length);

  return (
    <BrowserRouter>
      <div className="app-layout">
        <header className="site-header">
          <div className="container header-flex">
            <div>
              <h1>
                <Link to="/" className="brand-link">
                  Pulso Abierto
                </Link>
              </h1>
              <p className="subtitle">
                Consulta pública, filtrable y accesible del valor actual de las principales
                criptomonedas en dólares estadounidenses (USD).
              </p>
            </div>
            <div className="favorites-counter" aria-live="polite">
              Favoritos guardados: <strong>{favoritesCount}</strong>
            </div>
          </div>
        </header>

        <main id="main-content" className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/criptomonedas/:id" element={<DetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <div className="container">
            <p>
              Pulso Abierto — Datos públicos provistos por{' '}
              <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer">
                CoinGecko API
              </a>
              .
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
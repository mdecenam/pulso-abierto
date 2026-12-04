import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ADMITTED_CRYPTO_IDS, CryptoId, CryptoItem, RequestStatus } from '../types/crypto';
import { fetchSingleCryptoPrice } from '../services/cryptoService';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { StatusBanner } from '../components/StatusBanner';
import { formatUsdPrice } from '../utils/formatters';

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const [coin, setCoin] = useState<CryptoItem | null>(null);
  const [status, setStatus] = useState<RequestStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const isValidCryptoId = (value: string | undefined): value is CryptoId => {
    return Boolean(value && ADMITTED_CRYPTO_IDS.includes(value as CryptoId));
  };

  const isFavorite = useFavoritesStore((state) =>
    isValidCryptoId(id) ? state.favoriteIds.includes(id) : false
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const loadDetail = async (cryptoId: CryptoId) => {
    setStatus('loading');
    try {
      const result = await fetchSingleCryptoPrice(cryptoId);
      if (!result) {
        setStatus('empty');
        setErrorMessage('No se encontró información de cotización para esta criptomoneda.');
      } else {
        setCoin(result);
        setStatus('success');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Error al consultar el detalle de la moneda.'
      );
    }
  };

  useEffect(() => {
    if (!isValidCryptoId(id)) {
      setStatus('error');
      return;
    }
    void loadDetail(id);
  }, [id]);

  if (!isValidCryptoId(id)) {
    return (
      <section className="detail-card" aria-labelledby="not-found-coin">
        <span className="status-badge">RECURSO NO ADMITIDO</span>
        <h2 id="not-found-coin">Criptomoneda no encontrada</h2>
        <p>
          El identificador <strong>"{id}"</strong> no corresponde a ninguna de las criptomonedas
          admitidas en Pulso Abierto (Bitcoin, Ethereum o Solana).
        </p>
        <Link to="/" className="btn btn-primary">
          Volver al listado principal
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-section" aria-labelledby="detail-heading">
      <nav aria-label="Navegación de regreso" className="breadcrumb-nav">
        <Link to="/" className="btn btn-secondary">
          ← Volver a cotizaciones
        </Link>
      </nav>

      {status === 'loading' && (
        <StatusBanner
          status="loading"
          message={`Cargando información detallada de ${id}...`}
          onRetry={() => void loadDetail(id)}
        />
      )}

      {status === 'error' && (
        <StatusBanner
          status="error"
          message={errorMessage}
          onRetry={() => void loadDetail(id)}
        />
      )}

      {status === 'success' && coin && (
        <article className={`detail-card ${isFavorite ? 'crypto-card-highlighted' : ''}`}>
          <div className="crypto-card-header">
            <h2 id="detail-heading" className="detail-title">
              {coin.name}
            </h2>
            <span className="crypto-symbol">{coin.symbol}</span>
          </div>

          {isFavorite && <p className="highlight-tag">En favoritos</p>}

          <p className="detail-price">{formatUsdPrice(coin.priceUsd)} USD</p>

          <div className="detail-actions">
            <button
              type="button"
              className="btn btn-primary"
              aria-pressed={isFavorite}
              onClick={() => toggleFavorite(coin.id)}
            >
              {isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            </button>
          </div>

          <dl className="detail-specs">
            <div className="spec-row">
              <dt>Identificador en API:</dt>
              <dd>{coin.id}</dd>
            </div>
            <div className="spec-row">
              <dt>Red principal:</dt>
              <dd>{coin.network}</dd>
            </div>
            <div className="spec-row">
              <dt>Descripción general:</dt>
              <dd>{coin.description}</dd>
            </div>
          </dl>
        </article>
      )}
    </section>
  );
}

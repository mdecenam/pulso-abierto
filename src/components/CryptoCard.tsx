import { Link } from 'react-router-dom';
import { CryptoItem } from '../types/crypto';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { formatUsdPrice } from '../utils/formatters';

interface CryptoCardProps {
  coin: CryptoItem;
}

export function CryptoCard({ coin }: CryptoCardProps) {
  const isFavorite = useFavoritesStore((state) => state.favoriteIds.includes(coin.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <article className={`crypto-card ${isFavorite ? 'crypto-card-highlighted' : ''}`}>
      <div className="crypto-card-header">
        <h3 className="crypto-name">{coin.name}</h3>
        <span className="crypto-symbol">{coin.symbol}</span>
      </div>

      {isFavorite && <p className="highlight-tag">En favoritos</p>}

      <p className="crypto-price">{formatUsdPrice(coin.priceUsd)}</p>
      <p className="crypto-currency">Dólares estadounidenses (USD)</p>

      <div className="card-actions">
        <button
          type="button"
          className="btn btn-outline"
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(coin.id)}
        >
          {isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        </button>

        <Link to={`/criptomonedas/${coin.id}`} className="btn btn-link">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}

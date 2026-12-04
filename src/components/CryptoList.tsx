import { CryptoItem } from '../types/crypto';
import { CryptoCard } from './CryptoCard';

interface CryptoListProps {
  items: CryptoItem[];
}

export function CryptoList({ items }: CryptoListProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="resultados-heading" className="results-section">
      <div className="results-header">
        <h2 id="resultados-heading">Cotizaciones actuales (USD)</h2>
        <span className="results-count" aria-live="polite">
          Mostrando {items.length} {items.length === 1 ? 'resultado' : 'resultados'}
        </span>
      </div>

      <div className="cards-grid">
        {items.map((coin) => (
          <CryptoCard key={coin.id} coin={coin} />
        ))}
      </div>
    </section>
  );
}
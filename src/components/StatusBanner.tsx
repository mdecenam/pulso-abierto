import { RequestStatus } from '../types/crypto';

interface StatusBannerProps {
  status: RequestStatus;
  message: string;
  onRetry: () => void;
}

const BADGE_LABELS: Record<RequestStatus, string> = {
  initial: 'LISTO',
  loading: 'CARGANDO',
  success: 'COMPLETADO',
  empty: 'SIN RESULTADOS',
  error: 'ERROR',
};

export function StatusBanner({ status, message, onRetry }: StatusBannerProps) {
  return (
    <section aria-labelledby="estado-heading" className="status-section">
      <h2 id="estado-heading" className="sr-only">
        Estado de la operación
      </h2>
      <div className={`status-box status-${status}`} role="status" aria-live="polite">
        <span className="status-badge">{BADGE_LABELS[status]}</span>
        <p>{message}</p>
        {status === 'error' && (
          <button type="button" className="btn btn-secondary retry-btn" onClick={onRetry}>
            Volver a intentar
          </button>
        )}
      </div>
    </section>
  );
}

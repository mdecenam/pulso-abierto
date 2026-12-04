import { useState, FormEvent } from 'react';
import { z } from 'zod';
import { FilterOption } from '../types/crypto';

const searchSchema = z.object({
  query: z
    .string()
    .trim()
    .min(2, 'Ingresá al menos 2 caracteres (sin contar espacios) para buscar.'),
  category: z.enum(['all', 'bitcoin', 'ethereum', 'solana'], {
    message: 'Seleccioná una criptomoneda admitida de la lista.',
  }),
});

interface SearchFormProps {
  initialQuery: string;
  initialCategory: FilterOption;
  simulateEmpty: boolean;
  isLoading: boolean;
  onSearchSubmit: (query: string, category: FilterOption) => void;
  onToggleSimulateEmpty: (checked: boolean) => void;
  onResetFilters: () => void;
}

export function SearchForm({
  initialQuery,
  initialCategory,
  simulateEmpty,
  isLoading,
  onSearchSubmit,
  onToggleSimulateEmpty,
  onResetFilters,
}: SearchFormProps) {
  const [queryInput, setQueryInput] = useState<string>(initialQuery);
  const [categoryInput, setCategoryInput] = useState<FilterOption>(initialCategory);
  const [errors, setErrors] = useState<{ query?: string; category?: string }>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = searchSchema.safeParse({
      query: queryInput,
      category: categoryInput,
    });

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        query: fieldErrors.query?.[0],
        category: fieldErrors.category?.[0],
      });
      return;
    }

    setErrors({});
    onSearchSubmit(parsed.data.query, parsed.data.category);
  };

  const handleClear = () => {
    setQueryInput('');
    setCategoryInput('all');
    setErrors({});
    onResetFilters();
  };

  return (
    <section aria-labelledby="consulta-heading" className="control-panel">
      <h2 id="consulta-heading">Panel de consulta y filtrado</h2>
      <form onSubmit={handleSubmit} className="consulta-form" noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="search-query" className="field-label">
              Buscar por nombre o símbolo (mín. 2 caracteres)
            </label>
            <input
              id="search-query"
              type="text"
              className={`text-input ${errors.query ? 'input-error' : ''}`}
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Ej: bit, eth, solana..."
              aria-invalid={Boolean(errors.query)}
              aria-describedby={errors.query ? 'error-query' : undefined}
            />
            {errors.query && (
              <p id="error-query" className="field-error-msg" role="alert">
                <strong>Error de validación:</strong> {errors.query}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="crypto-select" className="field-label">
              Filtrar criptomoneda
            </label>
            <select
              id="crypto-select"
              className={`select-input ${errors.category ? 'input-error' : ''}`}
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value as FilterOption)}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'error-category' : undefined}
            >
              <option value="all">Todas las disponibles (BTC, ETH, SOL)</option>
              <option value="bitcoin">Bitcoin (BTC)</option>
              <option value="ethereum">Ethereum (ETH)</option>
              <option value="solana">Solana (SOL)</option>
            </select>
            {errors.category && (
              <p id="error-category" className="field-error-msg" role="alert">
                <strong>Error de validación:</strong> {errors.category}
              </p>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="simular-vacio" className="checkbox-label">
            <input
              type="checkbox"
              id="simular-vacio"
              checked={simulateEmpty}
              onChange={(e) => onToggleSimulateEmpty(e.target.checked)}
            />
            Simular respuesta sin resultados (para prueba de estado vacío)
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? 'Consultando...' : 'Consultar y filtrar'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleClear}>
            Ver todas / Limpiar filtro
          </button>
        </div>
      </form>
    </section>
  );
}

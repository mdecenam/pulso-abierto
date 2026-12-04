import { useState, useEffect, useRef, useCallback } from 'react';
import { CryptoItem, FilterOption, RequestStatus } from '../types/crypto';
import { fetchCryptoPrices } from '../services/cryptoService';
import { SearchForm } from '../components/SearchForm';
import { StatusBanner } from '../components/StatusBanner';
import { CryptoList } from '../components/CryptoList';

export function HomePage() {
  const [allCoins, setAllCoins] = useState<CryptoItem[]>([]);
  const [status, setStatus] = useState<RequestStatus>('initial');
  const [statusMessage, setStatusMessage] = useState<string>(
    'Aún no se realizó una búsqueda filtrada. Podés consultar o filtrar las criptomonedas disponibles.'
  );

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('all');
  const [simulateEmpty, setSimulateEmpty] = useState<boolean>(false);

  const latestRequestIdRef = useRef<number>(0);

  const loadPrices = useCallback(
    async (categoryToFetch: FilterOption, queryText: string, emptyFlag: boolean) => {
      const requestId = ++latestRequestIdRef.current;

      setStatus('loading');
      setStatusMessage('Obteniendo cotizaciones actualizadas desde CoinGecko...');

      try {
        const fetchedCoins = await fetchCryptoPrices(categoryToFetch, emptyFlag);

        if (requestId !== latestRequestIdRef.current) return;

        setAllCoins(fetchedCoins);

        const normalizedQuery = queryText.trim().toLowerCase();
        const filtered = fetchedCoins.filter(
          (coin) =>
            normalizedQuery === '' ||
            coin.name.toLowerCase().includes(normalizedQuery) ||
            coin.symbol.toLowerCase().includes(normalizedQuery)
        );

        if (filtered.length === 0) {
          setStatus('empty');
          setStatusMessage(
            'La consulta finalizó correctamente, pero no se encontraron criptomonedas que coincidan con los criterios.'
          );
        } else {
          setStatus('success');
          setStatusMessage(
            `Cotizaciones actualizadas correctamente (${new Date().toLocaleTimeString('es-AR')}).`
          );
        }
      } catch (error) {
        if (requestId !== latestRequestIdRef.current) return;

        setAllCoins([]);
        setStatus('error');
        const msg =
          error instanceof Error
            ? error.message
            : 'Ocurrió un error inesperado al conectar con CoinGecko.';
        setStatusMessage(`No se pudieron cargar los datos. ${msg}`);
      }
    },
    []
  );

  useEffect(() => {
    void loadPrices('all', '', false);
  }, [loadPrices]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleCoins = allCoins.filter((coin) => {
    const matchesCategory = selectedCategory === 'all' || coin.id === selectedCategory;
    const matchesQuery =
      normalizedQuery === '' ||
      coin.name.toLowerCase().includes(normalizedQuery) ||
      coin.symbol.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const handleSearchSubmit = (query: string, category: FilterOption) => {
    setSearchQuery(query);
    setSelectedCategory(category);
    void loadPrices(category, query, simulateEmpty);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSimulateEmpty(false);
    void loadPrices('all', '', false);
  };

  return (
    <>
      <SearchForm
        initialQuery={searchQuery}
        initialCategory={selectedCategory}
        simulateEmpty={simulateEmpty}
        isLoading={status === 'loading'}
        onSearchSubmit={handleSearchSubmit}
        onToggleSimulateEmpty={setSimulateEmpty}
        onResetFilters={handleResetFilters}
      />

      <StatusBanner
        status={status}
        message={statusMessage}
        onRetry={() => void loadPrices(selectedCategory, searchQuery, simulateEmpty)}
      />

      <CryptoList items={visibleCoins} />
    </>
  );
}
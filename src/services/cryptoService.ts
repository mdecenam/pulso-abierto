import {
  ADMITTED_CRYPTO_IDS,
  CRYPTO_CATALOG,
  CoinGeckoResponse,
  CryptoId,
  CryptoItem,
} from '../types/crypto';

const API_BASE_URL = 'https://api.coingecko.com/api/v3/simple/price';

export async function fetchCryptoPrices(
  selectedFilter: 'all' | CryptoId = 'all',
  simulateEmpty = false
): Promise<CryptoItem[]> {
  const idsParam = selectedFilter === 'all' ? ADMITTED_CRYPTO_IDS.join(',') : selectedFilter;
  const url = `${API_BASE_URL}?ids=${idsParam}&vs_currencies=usd`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}: El servicio no respondió correctamente.`);
  }

  const data: CoinGeckoResponse = await response.json();

  if (simulateEmpty) {
    return [];
  }

  const items: CryptoItem[] = [];

  for (const id of ADMITTED_CRYPTO_IDS) {
    const price = data[id]?.usd;
    if (price !== undefined) {
      items.push({
        ...CRYPTO_CATALOG[id],
        priceUsd: price,
      });
    }
  }

  return items;
}

export async function fetchSingleCryptoPrice(id: CryptoId): Promise<CryptoItem | null> {
  const results = await fetchCryptoPrices(id, false);
  return results[0] ?? null;
}

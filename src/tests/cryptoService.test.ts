import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchCryptoPrices } from '../services/cryptoService';

describe('cryptoService - fetchCryptoPrices', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('devuelve los datos transformados y tipados cuando la respuesta HTTP es exitosa', async () => {
    const mockPayload = {
      bitcoin: { usd: 65000 },
      ethereum: { usd: 3200 },
      solana: { usd: 145 },
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockPayload,
    } as Response);

    const result = await fetchCryptoPrices('all', false);

    expect(result).toHaveLength(3);
    expect(result[0]).toMatchObject({
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      priceUsd: 65000,
    });
  });

  it('lanza un error comprensible cuando la respuesta HTTP tiene ok: false', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 503,
    } as Response);

    await expect(fetchCryptoPrices('all', false)).rejects.toThrow('Error HTTP 503');
  });
});

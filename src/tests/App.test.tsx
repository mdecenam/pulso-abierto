import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';
import { useFavoritesStore } from '../store/useFavoritesStore';
import * as cryptoService from '../services/cryptoService';

const MOCK_COINS = [
  {
    id: 'bitcoin' as const,
    name: 'Bitcoin',
    symbol: 'BTC',
    network: 'Bitcoin Mainnet',
    description: 'Criptomoneda pionera.',
    priceUsd: 60000,
  },
  {
    id: 'ethereum' as const,
    name: 'Ethereum',
    symbol: 'ETH',
    network: 'Ethereum Mainnet',
    description: 'Contratos inteligentes.',
    priceUsd: 3000,
  },
  {
    id: 'solana' as const,
    name: 'Solana',
    symbol: 'SOL',
    network: 'Solana Mainnet',
    description: 'Alta velocidad.',
    priceUsd: 150,
  },
];

describe('Pulso Abierto - Comportamientos observables', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    useFavoritesStore.setState({ favoriteIds: [] });
  });

  it('Caso B y A: muestra estado de carga, luego los resultados y permite marcar/desmarcar favoritos', async () => {
    const user = userEvent.setup();
    vi.spyOn(cryptoService, 'fetchCryptoPrices').mockResolvedValueOnce(MOCK_COINS);

    render(<App />);

    expect(screen.getByText(/Obteniendo cotizaciones actualizadas/i)).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: 'Bitcoin' })).toBeInTheDocument();
    expect(screen.getByText(/Mostrando 3 resultados/i)).toBeInTheDocument();

    const favButtons = screen.getAllByRole('button', { name: /Agregar a favoritos/i });
    await user.click(favButtons[0]);

    expect(screen.getByText(/Favoritos guardados:/i)).toHaveTextContent('Favoritos guardados: 1');
    expect(screen.getByRole('button', { name: /Quitar de favoritos/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Quitar de favoritos/i }));
    expect(screen.getByText(/Favoritos guardados:/i)).toHaveTextContent('Favoritos guardados: 0');
  });

  it('Caso C: muestra mensaje de error y permite reintentar la consulta hasta obtener resultados', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(cryptoService, 'fetchCryptoPrices')
      .mockRejectedValueOnce(new Error('Falla de conexión simulada'))
      .mockResolvedValueOnce(MOCK_COINS);

    render(<App />);

    expect(await screen.findByText(/Falla de conexión simulada/i)).toBeInTheDocument();
    const retryButton = screen.getByRole('button', { name: /Volver a intentar/i });

    await user.click(retryButton);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Bitcoin' })).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});



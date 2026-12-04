export type CryptoId = 'bitcoin' | 'ethereum' | 'solana';

export type FilterOption = 'all' | CryptoId;

export interface CryptoMetadata {
  id: CryptoId;
  name: string;
  symbol: string;
  network: string;
  description: string;
}

export interface CryptoItem extends CryptoMetadata {
  priceUsd: number;
}

export interface CoinGeckoResponse {
  bitcoin?: { usd: number };
  ethereum?: { usd: number };
  solana?: { usd: number };
}

export type RequestStatus = 'initial' | 'loading' | 'success' | 'empty' | 'error';

export const CRYPTO_CATALOG: Record<CryptoId, CryptoMetadata> = {
  bitcoin: {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    network: 'Bitcoin Mainnet (Proof of Work)',
    description:
      'Primera criptomoneda descentralizada creada en 2009. Funciona como reserva de valor digital y medio de intercambio peer-to-peer.',
  },
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    network: 'Ethereum Mainnet (Proof of Stake)',
    description:
      'Plataforma descentralizada de código abierto que permite ejecutar contratos inteligentes y aplicaciones descentralizadas (dApps).',
  },
  solana: {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    network: 'Solana Mainnet (Proof of History + PoS)',
    description:
      'Blockchain de alto rendimiento diseñada para transacciones rápidas y de bajo costo, orientada a finanzas descentralizadas y Web3.',
  },
};

export const ADMITTED_CRYPTO_IDS: CryptoId[] = ['bitcoin', 'ethereum', 'solana'];

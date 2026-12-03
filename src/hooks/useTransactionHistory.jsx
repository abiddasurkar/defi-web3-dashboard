import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { mainnet, polygon, arbitrum, optimism, base } from 'wagmi/chains';

// Mock transaction data (in real app, use Etherscan/Alchemy/Moralis APIs)
const MOCK_TRANSACTIONS = {
  [mainnet.id]: [
    {
      hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef12',
      type: 'swap',
      from: '0x742d35Cc6629C0532c94C2b7AF073B4cD1b78007',
      to: '0x7a250d5630b4cf539739df2c5dacb4c659f2488d',
      value: '1000000000000000000',
      timestamp: Date.now() - 3600000,
      status: 'success',
      methodName: 'swapExactETHForTokens',
      gasFee: '21000000000000000',
      tokenSymbol: 'USDC',
      tokenAmount: '2000000000',
      blockNumber: 18500000,
      chainId: mainnet.id
    },
    {
      hash: '0x2345678901bcdef12345678901bcdef12345678901bcdef12345678901bcdef123',
      type: 'send',
      from: '0x742d35Cc6629C0532c94C2b7AF073B4cD1b78007',
      to: '0x8ba1f109551bd432803012645hac136c1de4b92b',
      value: '500000000000000000',
      timestamp: Date.now() - 7200000,
      status: 'success',
      methodName: 'transfer',
      gasFee: '21000000000000000',
      tokenSymbol: null,
      tokenAmount: null,
      blockNumber: 18499950,
      chainId: mainnet.id
    }
  ],
  [polygon.id]: [
    {
      hash: '0x3456789012cdef123456789012cdef123456789012cdef123456789012cdef1234',
      type: 'defi',
      from: '0x742d35Cc6629C0532c94C2b7AF073B4cD1b78007',
      to: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
      value: '0',
      timestamp: Date.now() - 10800000,
      status: 'success',
      methodName: 'deposit',
      gasFee: '100000000000000000',
      tokenSymbol: 'DAI',
      tokenAmount: '1000000000000000000000',
      blockNumber: 45000000,
      chainId: polygon.id
    }
  ],
  [arbitrum.id]: [
    {
      hash: '0x456789013def12345678902def12345678903def12345678904def12345678904',
      type: 'receive',
      from: '0x8ba1f109551bd432803012645hac136c1de4b92b',
      to: '0x742d35Cc6629C0532c94C2b7AF073B4cD1b78007',
      value: '2000000000000000000',
      timestamp: Date.now() - 14400000,
      status: 'success',
      methodName: 'transfer',
      gasFee: '5000000000000000',
      tokenSymbol: null,
      tokenAmount: null,
      blockNumber: 120000000,
      chainId: arbitrum.id
    }
  ]
};

// Common DeFi protocol addresses
const DEFI_PROTOCOLS = {
  [mainnet.id]: {
    '0x3d9819210A31b4961b30EF54bE2aeD79B9c9Cd3B': 'Compound',
    '0x7d2768dE32b0b80b7a3454c06BdAc94A69DDc7A9': 'Aave',
    '0xE592427A0AEce92De3Edee1F18E0157C05861564': 'Uniswap V3',
    '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D': 'Uniswap V2',
    '0xd9e1cE17f2641f24aE83637ab66a2cca9C378B9F': 'SushiSwap'
  },
  [polygon.id]: {
    '0x8dff5e27ea6b7ac08ebfdf9eb090f32ee9a30fcf': 'Aave',
    '0xa5e0829caced8ffdd4de3c43696c57f7d7a678ff': 'QuickSwap'
  },
  [arbitrum.id]: {
    '0x794a61358D6845594F94dc1DB02A252b5b4814aD': 'Aave',
    '0x1b02dA8Cb0d097eB8D57A175b88c7D8b47997506': 'SushiSwap'
  }
};

export const useTransactionHistory = (chainId = mainnet.id) => {
  const { address, isConnected } = useAccount();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTransactions = async () => {
    if (!isConnected || !address) return;

    setLoading(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real implementation, use:
      // - Etherscan API for Ethereum
      // - Polygonscan API for Polygon
      // - Arbitrum API for Arbitrum
      // - Alchemy/Moralis for multi-chain support
      
      const mockTxs = MOCK_TRANSACTIONS[chainId] || [];
      const enrichedTxs = mockTxs.map(tx => ({
        ...tx,
        from: address, // Replace with actual address
        protocol: DEFI_PROTOCOLS[chainId]?.[tx.to] || null,
        valueETH: tx.value !== '0' ? (parseInt(tx.value) / 1e18) : 0,
        gasFeeETH: parseInt(tx.gasFee) / 1e18,
        timestamp: new Date(tx.timestamp).toISOString()
      }));

      setTransactions(enrichedTxs);
    } catch (err) {
      setError('Failed to fetch transactions');
      console.error('Transaction fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [chainId, address, isConnected]);

  const refetch = () => {
    fetchTransactions();
  };

  // Calculate gas analytics
  const gasAnalytics = transactions.reduce((acc, tx) => {
    acc.totalTransactions++;
    acc.totalGasFee += tx.gasFeeETH;
    acc.totalValue += tx.valueETH;
    if (tx.status === 'failed') acc.failedTxCount++;
    return acc;
  }, {
    totalTransactions: 0,
    totalGasFee: 0,
    totalValue: 0,
    failedTxCount: 0,
    averageGasPrice: transactions.length > 0 ? 
      (transactions.reduce((sum, tx) => sum + (tx.gasFeeETH / 21000), 0) / transactions.length) : 0
  });

  return {
    transactions: transactions.sort((a, b) => b.timestamp.localeCompare(a.timestamp)),
    loading,
    error,
    refetch,
    gasAnalytics
  };
};

export const useMultiChainTransactionHistory = () => {
  const chains = [mainnet.id, polygon.id, arbitrum.id, optimism.id, base.id];
  const [allTransactions, setAllTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const chainHistories = chains.map(chainId => useTransactionHistory(chainId));

  useEffect(() => {
    const isLoading = chainHistories.some(h => h.loading);
    setLoading(isLoading);
    
    const allTxs = chainHistories.flatMap(h => h.transactions);
    setAllTransactions(allTxs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
  }, [chainHistories]);

  const refetchAll = async () => {
    setLoading(true);
    await Promise.all(chainHistories.map(h => h.refetch()));
    setLoading(false);
  };

  const totalGasAnalytics = chainHistories.reduce((acc, history) => {
    acc.totalTransactions += history.gasAnalytics.totalTransactions;
    acc.totalGasFee += history.gasAnalytics.totalGasFee;
    acc.totalValue += history.gasAnalytics.totalValue;
    acc.failedTxCount += history.gasAnalytics.failedTxCount;
    return acc;
  }, {
    totalTransactions: 0,
    totalGasFee: 0,
    totalValue: 0,
    failedTxCount: 0
  });

  return {
    transactions: allTransactions,
    loading,
    refetch: refetchAll,
    gasAnalytics: totalGasAnalytics,
    chains: chains.map(chainId => ({
      chainId,
      transactionCount: chainHistories.find(h => h.transactions[0]?.chainId === chainId)?.transactions.length || 0
    }))
  };
};
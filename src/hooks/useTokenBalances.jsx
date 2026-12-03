import { useState, useEffect } from 'react';
import { useAccount, useBalance, useReadContracts } from 'wagmi';
import { mainnet, polygon, arbitrum, optimism, base } from 'wagmi/chains';
import { erc20Abi } from 'viem';

// Popular token addresses across chains
const POPULAR_TOKENS = {
  [mainnet.id]: {
    '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48': { symbol: 'USDC', decimals: 6, name: 'USD Coin' },
    '0xdAC17F958D2ee523a2206206994597C13D831ec7': { symbol: 'USDT', decimals: 6, name: 'Tether' },
    '0x6B175474E89094C44Da98b954EedeAC495271d0F': { symbol: 'DAI', decimals: 18, name: 'Dai Stablecoin' },
    '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599': { symbol: 'WBTC', decimals: 8, name: 'Wrapped Bitcoin' },
    '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2': { symbol: 'WETH', decimals: 18, name: 'Wrapped Ether' },
  },
  [polygon.id]: {
    '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174': { symbol: 'USDC', decimals: 6, name: 'USD Coin' },
    '0xc2132D05D31c914a87C6611C10748AEb04B58e8F': { symbol: 'USDT', decimals: 6, name: 'Tether' },
    '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063': { symbol: 'DAI', decimals: 18, name: 'Dai Stablecoin' },
    '0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6': { symbol: 'WBTC', decimals: 8, name: 'Wrapped Bitcoin' },
    '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619': { symbol: 'WETH', decimals: 18, name: 'Wrapped Ether' },
  },
  [arbitrum.id]: {
    '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8': { symbol: 'USDC', decimals: 6, name: 'USD Coin' },
    '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9': { symbol: 'USDT', decimals: 6, name: 'Tether' },
    '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1': { symbol: 'DAI', decimals: 18, name: 'Dai Stablecoin' },
    '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f': { symbol: 'WBTC', decimals: 8, name: 'Wrapped Bitcoin' },
    '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1': { symbol: 'WETH', decimals: 18, name: 'Wrapped Ether' },
  },
  [optimism.id]: {
    '0x7F5c764cBc14f9669B88837ca1490cCa17c31607': { symbol: 'USDC', decimals: 6, name: 'USD Coin' },
    '0x94b008aA00579c1307B0EF2c499aD98a8ce58e58': { symbol: 'USDT', decimals: 6, name: 'Tether' },
    '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1': { symbol: 'DAI', decimals: 18, name: 'Dai Stablecoin' },
    '0x68f180fcCe6836688e9084f035309E29Bf0A2095': { symbol: 'WBTC', decimals: 8, name: 'Wrapped Bitcoin' },
    '0x4200000000000000000000000000000000000006': { symbol: 'WETH', decimals: 18, name: 'Wrapped Ether' },
  },
  [base.id]: {
    '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913': { symbol: 'USDC', decimals: 6, name: 'USD Coin' },
    '0x4200000000000000000000000000000000000006': { symbol: 'WETH', decimals: 18, name: 'Wrapped Ether' },
  }
};

// Mock price data (in real app, use CoinGecko API)
const TOKEN_PRICES = {
  'ETH': 2500,
  'WETH': 2500,
  'USDC': 1.00,
  'USDT': 1.00,
  'DAI': 1.00,
  'WBTC': 42000,
};

export const useTokenBalances = (chainId = mainnet.id) => {
  const { address, isConnected } = useAccount();
  const [customTokens, setCustomTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Get native token balance
  const { data: nativeBalance, refetch: refetchNative } = useBalance({
    address: address,
    chainId: chainId,
  });

  // Prepare token contracts for batch reading
  const tokenContracts = Object.keys(POPULAR_TOKENS[chainId] || {}).map(tokenAddress => ({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: [address],
    chainId: chainId,
  }));

  // Add custom tokens for this chain
  customTokens
    .filter(token => token.chainId === chainId)
    .forEach(token => {
      tokenContracts.push({
        address: token.address,
        abi: erc20Abi,
        functionName: 'balanceOf',
        args: [address],
        chainId: chainId,
      });
    });

  // Batch read token balances
  const { data: tokenBalances, refetch: refetchTokens } = useReadContracts({
    contracts: tokenContracts,
    query: {
      enabled: isConnected && tokenContracts.length > 0,
    },
  });

  const addCustomToken = (tokenAddress, chainId) => {
    if (!tokenAddress.trim()) return;
    
    const newToken = {
      address: tokenAddress,
      symbol: 'CUSTOM',
      name: 'Custom Token',
      decimals: 18,
      chainId: chainId,
      isCustom: true
    };
    
    setCustomTokens(prev => {
      const exists = prev.some(t => t.address.toLowerCase() === tokenAddress.toLowerCase() && t.chainId === chainId);
      return exists ? prev : [...prev, newToken];
    });
  };

  const removeCustomToken = (tokenAddress, chainId) => {
    setCustomTokens(prev => prev.filter(token => 
      !(token.address.toLowerCase() === tokenAddress.toLowerCase() && token.chainId === chainId)
    ));
  };

  const refetchAll = async () => {
    setLoading(true);
    await Promise.all([refetchNative(), refetchTokens()]);
    setLastUpdated(new Date());
    setLoading(false);
  };

  // Process token balances data
  const processTokenBalances = () => {
    if (!isConnected || !address) return [];

    const tokens = [];
    
    // Add native token
    if (nativeBalance) {
      tokens.push({
        address: 'native',
        symbol: nativeBalance.symbol,
        name: nativeBalance.symbol === 'ETH' ? 'Ethereum' : `Wrapped ${nativeBalance.symbol}`,
        balance: nativeBalance.value.toString(),
        decimals: 18,
        formattedBalance: nativeBalance.formatted,
        usdValue: (parseFloat(nativeBalance.formatted) * (TOKEN_PRICES[nativeBalance.symbol] || 0)),
        chainId: chainId,
        chainName: getChainName(chainId),
        icon: getTokenIcon(nativeBalance.symbol),
        isNative: true
      });
    }

    // Add ERC-20 tokens
    if (tokenBalances) {
      const allTokens = { ...POPULAR_TOKENS[chainId] };
      
      // Add custom tokens to the list
      customTokens
        .filter(token => token.chainId === chainId)
        .forEach(token => {
          allTokens[token.address] = {
            symbol: token.symbol,
            name: token.name,
            decimals: token.decimals,
            isCustom: true
          };
        });

      Object.keys(allTokens).forEach((tokenAddress, index) => {
        const balanceData = tokenBalances[index];
        const tokenInfo = allTokens[tokenAddress];
        
        if (balanceData && balanceData.status === 'success' && balanceData.result > 0) {
          const balance = balanceData.result.toString();
          const formattedBalance = (parseInt(balance) / Math.pow(10, tokenInfo.decimals)).toFixed(6);
          const usdValue = parseFloat(formattedBalance) * (TOKEN_PRICES[tokenInfo.symbol] || 0);

          tokens.push({
            address: tokenAddress,
            symbol: tokenInfo.symbol,
            name: tokenInfo.name,
            balance: balance,
            decimals: tokenInfo.decimals,
            formattedBalance: formattedBalance,
            usdValue: usdValue,
            chainId: chainId,
            chainName: getChainName(chainId),
            icon: getTokenIcon(tokenInfo.symbol),
            isCustom: tokenInfo.isCustom
          });
        }
      });
    }

    return tokens;
  };

  const tokenBalancesData = processTokenBalances();
  const totalPortfolioValue = tokenBalancesData.reduce((sum, token) => sum + (token.usdValue || 0), 0);

  return {
    tokens: tokenBalancesData,
    totalValue: totalPortfolioValue,
    loading,
    lastUpdated,
    refetch: refetchAll,
    addCustomToken,
    removeCustomToken,
    customTokens: customTokens.filter(token => token.chainId === chainId)
  };
};

// Helper functions
const getChainName = (chainId) => {
  const chains = {
    [mainnet.id]: 'Ethereum',
    [polygon.id]: 'Polygon',
    [arbitrum.id]: 'Arbitrum',
    [optimism.id]: 'Optimism',
    [base.id]: 'Base'
  };
  return chains[chainId] || 'Unknown';
};

const getTokenIcon = (symbol) => {
  const icons = {
    'ETH': '🔷',
    'WETH': '🔷',
    'USDC': '💵',
    'USDT': '💵',
    'DAI': '💰',
    'WBTC': '₿',
    'CUSTOM': '🔍'
  };
  return icons[symbol] || '🪙';
};

// Multi-chain portfolio hook
export const useMultiChainPortfolio = () => {
  const chains = [mainnet.id, polygon.id, arbitrum.id, optimism.id, base.id];
  const [allTokens, setAllTokens] = useState([]);
  const [loading, setLoading] = useState(false);

  const portfolio = chains.map(chainId => useTokenBalances(chainId));

  useEffect(() => {
    const isLoading = portfolio.some(p => p.loading);
    setLoading(isLoading);
    
    const tokens = portfolio.flatMap(p => p.tokens);
    setAllTokens(tokens);
  }, [portfolio]);

  const refetchAll = async () => {
    setLoading(true);
    await Promise.all(portfolio.map(p => p.refetch()));
    setLoading(false);
  };

  const totalValue = allTokens.reduce((sum, token) => sum + (token.usdValue || 0), 0);

  return {
    tokens: allTokens,
    totalValue,
    loading,
    refetch: refetchAll,
    chains: chains.map(chainId => ({
      chainId,
      chainName: getChainName(chainId),
      value: portfolio.find(p => p.tokens[0]?.chainId === chainId)?.totalValue || 0
    }))
  };
};
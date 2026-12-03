import React from ' useState } from 'react';
import { useAccount } from 'wagmi';
import { useMultiChainPortfolio } from '../../hooks/useTokenBalances';
import { mainnet, polygon, arbitrum, optimism, base } from 'wagmi/chains';

const PortfolioOverview = () => {
  const { isConnected } = useAccount();
  const { tokens, totalValue, loading, refetch, chains } = useMultiChainPortfolio();
  const [selectedChain, setSelectedChain] = useState('all');

  const filteredTokens = selectedChain === 'all' 
    ? tokens 
    : tokens.filter(token => token.chainId === parseInt(selectedChain));

  const chainDistribution = chains.filter(chain => chain.value > 0);
  const totalTokens = filteredTokens.length;
  const totalChains = new Set(filteredTokens.map(t => t.chainId)).size;

  const getChainInfo = (chainId) => {
    const chainInfo = {
      [mainnet.id]: { name: 'Ethereum', color: 'bg-blue-500' },
      [polygon.id]: { name: 'Polygon', color: 'bg-purple-500' },
      [arbitrum.id]: { name: 'Arbitrum', color: 'bg-cyan-500' },
      [optimism.id]: { name: 'Optimism', color: 'bg-red-500' },
      [base.id]: { name: 'Base', color: 'bg-blue-400' }
    };
    return chainInfo[chainId] || { name: 'Unknown', color: 'bg-gray-500' };
  };

  if (!isConnected) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <span>📊</span>
          <span>Portfolio Overview</span>
        </h3>
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-4">👛</div>
          <p className="text-lg">Connect your wallet to view your portfolio</p>
        </div>
      </div>
    );
  }

  if (loading && tokens.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <span>📊</span>
          <span>Portfolio Overview</span>
        </h3>
        <div className="animate-pulse space-y-4">
          <div className="h-20 bg-gray-200 rounded-lg"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold flex items-center space-x-2">
            <span>💰</span>
            <span>Total Portfolio Value</span>
          </h3>
          <button 
            onClick={refetch}
            disabled={loading}
            className="text-blue-200 hover:text-white text-sm bg-white bg-opacity-20 px-3 py-1 rounded-lg disabled:opacity-50"
          >
            {loading ? '🔄 Updating...' : '🔄 Refresh'}
          </button>
        </div>
        
        <div className="flex items-baseline space-x-3">
          <span className="text-3xl font-bold">
            ${totalValue.toLocaleString('en-US', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            })}
          </span>
          <span className="text-blue-200 text-lg">USD</span>
        </div>
        
        <div className="mt-3 flex items-center space-x-4 text-blue-200">
          <span>{totalTokens} tokens</span>
          <span>•</span>
          <span>{totalChains} chains</span>
          <span>•</span>
          <span className="text-green-200">Live</span>
        </div>

        {/* Chain Distribution */}
        {chainDistribution.length > 0 && (
          <div className="mt-4">
            <div className="text-sm text-blue-200 mb-2">Distribution by Chain</div>
            <div className="flex space-x-1 h-2 rounded-full overflow-hidden">
              {chainDistribution.map((chain, index) => {
                const percentage = (chain.value / totalValue) * 100;
                const chainInfo = getChainInfo(chain.chainId);
                return (
                  <div
                    key={chain.chainId}
                    className={`${chainInfo.color} transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                    title={`${chainInfo.name}: ${percentage.toFixed(1)}%`}
                  />
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {chainDistribution.map(chain => {
                const percentage = (chain.value / totalValue) * 100;
                const chainInfo = getChainInfo(chain.chainId);
                return (
                  <div key={chain.chainId} className="flex items-center space-x-1 text-xs">
                    <div className={`w-3 h-3 rounded ${chainInfo.color}`}></div>
                    <span>{chainInfo.name}</span>
                    <span>({percentage.toFixed(1)}%)</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Chain Filter */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Filter by Chain:</span>
          <select 
            value={selectedChain}
            onChange={(e) => setSelectedChain(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Chains</option>
            {chains.map(chain => (
              <option key={chain.chainId} value={chain.chainId}>
                {getChainInfo(chain.chainId).name}
              </option>
            ))}
          </select>
          <span className="text-sm text-gray-600">
            Showing {filteredTokens.length} tokens
          </span>
        </div>
      </div>

      {/* Token Balances */}
      {filteredTokens.length > 0 ? (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gray-50">
            <h3 className="text-xl font-semibold flex items-center space-x-2">
              <span>🪙</span>
              <span>Token Balances</span>
            </h3>
          </div>

          <div className="divide-y divide-gray-200">
            {filteredTokens.map((token, index) => (
              <div 
                key={`${token.chainId}-${token.address}-${index}`} 
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{token.icon}</div>
                    <div>
                      <div className="flex items-center space-x-3">
                        <span className="font-bold text-gray-900 text-lg">{token.symbol}</span>
                        {token.isCustom && (
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                            Custom
                          </span>
                        )}
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {token.chainName}
                        </span>
                        {token.isNative && (
                          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                            Native
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mt-1">{token.name}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-lg">
                      {parseFloat(token.formattedBalance).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 6
                      })} {token.symbol}
                    </div>
                    {token.usdValue !== undefined && (
                      <div className="text-gray-600 mt-1">
                        ${token.usdValue.toLocaleString('en-US', { 
                          minimumFractionDigits: 2, 
                          maximumFractionDigits: 2 
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="text-4xl mb-4">🪙</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No tokens found</h3>
          <p className="text-gray-600">
            {selectedChain === 'all' 
              ? "You don't have any token balances on supported chains."
              : "You don't have any token balances on this chain."
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default PortfolioOverview;
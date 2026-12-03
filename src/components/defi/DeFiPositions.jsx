import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { useMultiChainDeFiPositions } from '../../hooks/useDeFiPositions';
import { mainnet, polygon, arbitrum, optimism, base } from 'wagmi/chains';

const DeFiPositions = () => {
  const { isConnected } = useAccount();
  const { positions, yieldOpportunities, loading, error, refetch, metrics } = useMultiChainDeFiPositions();
  const [activeTab, setActiveTab] = useState('positions');

  const getChainInfo = (chainId) => {
    const chains = {
      [mainnet.id]: { name: 'Ethereum', color: 'bg-blue-500' },
      [polygon.id]: { name: 'Polygon', color: 'bg-purple-500' },
      [arbitrum.id]: { name: 'Arbitrum', color: 'bg-cyan-500' },
      [optimism.id]: { name: 'Optimism', color: 'bg-red-500' },
      [base.id]: { name: 'Base', color: 'bg-blue-400' }
    };
    return chains[chainId] || { name: 'Unknown', color: 'bg-gray-500' };
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Low': return 'text-green-600 bg-green-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'High': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'lending': return 'text-blue-600 bg-blue-50';
      case 'borrowing': return 'text-orange-600 bg-orange-50';
      case 'liquidity': return 'text-green-600 bg-green-50';
      case 'trading': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  if (!isConnected) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <span>🏦</span>
          <span>DeFi Positions</span>
        </h3>
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-4">🏦</div>
          <p className="text-lg">Connect your wallet to view DeFi positions</p>
        </div>
      </div>
    );
  }

  if (loading && positions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <span>🏦</span>
          <span>DeFi Positions</span>
        </h3>
        <div className="animate-pulse space-y-4">
          <div className="h-20 bg-gray-200 rounded-lg"></div>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <span>🏦</span>
          <span>DeFi Positions</span>
        </h3>
        <div className="text-center py-8 text-red-600">
          <div className="text-4xl mb-4">❌</div>
          <p>{error}</p>
          <button 
            onClick={refetch}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* DeFi Summary */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold flex items-center space-x-2">
            <span>🏦</span>
            <span>DeFi Portfolio</span>
          </h3>
          <button 
            onClick={refetch}
            disabled={loading}
            className="text-purple-200 hover:text-white text-sm bg-white bg-opacity-20 px-3 py-2 rounded-lg disabled:opacity-50"
          >
            {loading ? '🔄 Updating...' : '🔄 Refresh'}
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold">
              ${metrics.totalValue.toLocaleString('en-US', { 
                minimumFractionDigits: 2, 
                maximumFractionDigits: 2 
              })}
            </div>
            <div className="text-purple-200 mt-1">Total Value Locked</div>
          </div>
          <div>
            <div className="text-3xl font-bold">
              {metrics.averageApy.toFixed(1)}%
            </div>
            <div className="text-purple-200 mt-1">Average APY</div>
          </div>
          <div>
            <div className="text-3xl font-bold">
              {metrics.positionsCount}
            </div>
            <div className="text-purple-200 mt-1">Active Positions</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('positions')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'positions'
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Active Positions ({positions.length})
            </button>
            <button
              onClick={() => setActiveTab('opportunities')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'opportunities'
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Yield Opportunities ({yieldOpportunities.length})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'positions' ? (
            <div className="space-y-4">
              {positions.length > 0 ? (
                positions.map((position, index) => {
                  const chainInfo = getChainInfo(position.chainId);
                  return (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{position.icon}</div>
                          <div>
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="font-bold text-gray-900 text-lg">{position.protocol}</span>
                              <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(position.type)}`}>
                                {position.type}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded-full text-white ${chainInfo.color}`}>
                                {chainInfo.name}
                              </span>
                            </div>
                            <p className="text-gray-600">{position.description}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              Platform: {position.platform}
                            </p>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="font-bold text-gray-900 text-lg">
                            {parseFloat(position.amount).toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 6
                            })} {position.token}
                          </div>
                          <div className="text-gray-600 mt-1">
                            ${position.usdValue.toLocaleString('en-US', { 
                              minimumFractionDigits: 2, 
                              maximumFractionDigits: 2 
                            })}
                          </div>
                          <div className="text-sm font-semibold text-green-600 mt-1">
                            {position.apy.toFixed(2)}% APY
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-4">🏦</div>
                  <p>No active DeFi positions found</p>
                  <p className="text-sm mt-1">Your positions in Aave, Compound, Uniswap, etc. will appear here</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {yieldOpportunities.length > 0 ? (
                yieldOpportunities.map((opportunity, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="font-bold text-gray-900">{opportunity.protocol}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getRiskColor(opportunity.riskLevel)}`}>
                            {opportunity.riskLevel} Risk
                          </span>
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {opportunity.category}
                          </span>
                        </div>
                        <p className="text-gray-600">{opportunity.pool} - {opportunity.symbol}</p>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                          <span>{opportunity.chain}</span>
                          <span>•</span>
                          <span>Min: ${opportunity.minimum}</span>
                          <span>•</span>
                          <span>TVL: ${(opportunity.tvl / 1000000).toFixed(0)}M</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {opportunity.apy.toFixed(1)}%
                        </div>
                        <div className="text-sm text-gray-600">APY</div>
                        <button className="mt-2 bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                          Invest
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-4">🌱</div>
                  <p>No yield opportunities available</p>
                  <p className="text-sm mt-1">Check back later for new investment opportunities</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeFiPositions;
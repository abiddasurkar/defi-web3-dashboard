import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { useTokenBalances } from '../../hooks/useTokenBalances';
import { mainnet, polygon, arbitrum, optimism, base } from 'wagmi/chains';

const TokenSearch = () => {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState(mainnet.id);
  const [tokenAddress, setTokenAddress] = useState('');

  const chains = [
    { id: mainnet.id, name: 'Ethereum', icon: '🔷' },
    { id: polygon.id, name: 'Polygon', icon: '🟣' },
    { id: arbitrum.id, name: 'Arbitrum', icon: '🔵' },
    { id: optimism.id, name: 'Optimism', icon: '🔴' },
    { id: base.id, name: 'Base', icon: '🔵' }
  ];

  const { addCustomToken, removeCustomToken, customTokens } = useTokenBalances(activeTab);

  const handleAddToken = () => {
    if (!tokenAddress.trim()) return;
    
    // Basic address validation
    if (!tokenAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      alert('Please enter a valid Ethereum address starting with 0x');
      return;
    }

    addCustomToken(tokenAddress, activeTab);
    setTokenAddress('');
  };

  const quickAddTokens = {
    [mainnet.id]: [
      { address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', symbol: 'USDC' },
      { address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', symbol: 'USDT' },
      { address: '0x6B175474E89094C44Da98b954EedeAC495271d0F', symbol: 'DAI' },
    ],
    [polygon.id]: [
      { address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174', symbol: 'USDC' },
      { address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F', symbol: 'USDT' },
      { address: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063', symbol: 'DAI' },
    ],
    [arbitrum.id]: [
      { address: '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8', symbol: 'USDC' },
      { address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', symbol: 'USDT' },
      { address: '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1', symbol: 'DAI' },
    ],
    [optimism.id]: [
      { address: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607', symbol: 'USDC' },
      { address: '0x94b008aA00579c1307B0EF2c499aD98a8ce58e58', symbol: 'USDT' },
      { address: '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1', symbol: 'DAI' },
    ],
    [base.id]: [
      { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', symbol: 'USDC' },
      { address: '0x4200000000000000000000000000000000000006', symbol: 'WETH' },
    ]
  };

  if (!isConnected) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">🔍 Token Search</h3>
        <div className="text-center py-8 text-gray-500">
          <div className="text-3xl mb-3">🔍</div>
          <p>Connect your wallet to search for tokens</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">🔍 Add Custom Token</h3>

      {/* Chain Tabs */}
      <div className="mb-6">
        <div className="text-sm font-medium text-gray-700 mb-3">Select Chain:</div>
        <div className="flex space-x-1 overflow-x-auto pb-2">
          {chains.map((chain) => (
            <button
              key={chain.id}
              onClick={() => setActiveTab(chain.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === chain.id
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span>{chain.icon}</span>
              <span>{chain.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Token Address Input */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Token Contract Address
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              value={tokenAddress}
              onChange={(e) => setTokenAddress(e.target.value)}
              placeholder="0x..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              onKeyPress={(e) => e.key === 'Enter' && handleAddToken()}
            />
            <button
              onClick={handleAddToken}
              disabled={!tokenAddress.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Add
            </button>
          </div>
        </div>

        {/* Quick Add Buttons */}
        <div>
          <div className="text-sm font-medium text-gray-700 mb-2">Quick Add:</div>
          <div className="flex flex-wrap gap-2">
            {quickAddTokens[activeTab]?.map((token) => (
              <button
                key={token.address}
                onClick={() => {
                  setTokenAddress(token.address);
                  setTimeout(handleAddToken, 100);
                }}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded text-sm transition-colors border border-gray-300"
              >
                {token.symbol}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Tokens List */}
        {customTokens.length > 0 && (
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-3">Your Custom Tokens</h4>
            <div className="space-y-2">
              {customTokens.map((token) => (
                <div
                  key={token.address}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-900">{token.symbol}</span>
                      <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                        Custom
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{token.name}</p>
                    <p className="text-xs text-gray-500 font-mono">
                      {token.address.slice(0, 8)}...{token.address.slice(-6)}
                    </p>
                  </div>

                  <button
                    onClick={() => removeCustomToken(token.address, activeTab)}
                    className="text-red-600 hover:text-red-700 text-sm p-1 rounded-full hover:bg-red-50"
                    title="Remove token"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">💡 How to use</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Paste the token contract address from the selected chain</li>
            <li>• Use quick add buttons for popular tokens</li>
            <li>• Custom tokens will appear in your portfolio</li>
            <li>• Supported chains: Ethereum, Polygon, Arbitrum, Optimism, Base</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TokenSearch;
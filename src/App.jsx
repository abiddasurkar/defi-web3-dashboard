import React from 'react';
import { useAccount } from 'wagmi';
import WalletConnection from './components/wallet/WalletConnection';
import PortfolioOverview from './components/portfolio/PortfolioOverview';
import TokenSearch from './components/portfolio/TokenSearch';
import TransactionHistory from './components/transactions/TransactionHistory';
import DeFiPositions from './components/defi/DeFiPositions';

function App() {
  const { isConnected, address } = useAccount();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 bg-white bg-opacity-80 backdrop-blur-lg border-b border-gray-200 z-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
              🚀
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                DeFi Portfolio Dashboard
              </h1>
              <p className="text-sm text-gray-600">
                Track your multi-chain DeFi positions with real-time analytics
              </p>
            </div>
          </div>

          {isConnected && (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-green-700">
                  Wallet Connected
                </span>
              </div>
              <div className="hidden sm:block text-sm text-gray-600 font-mono">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-96 py-12 px-4">
            <div className="max-w-md w-full">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">📊</div>
                <h2 className="text-4xl font-bold mb-4 text-gray-900">
                  Welcome to DeFi Analytics
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Your complete multi-chain portfolio manager. Connect your wallet to get started.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <WalletConnection />
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                {[
                  { icon: '🔗', title: 'Multi-Chain', desc: 'Ethereum, Polygon, Arbitrum & more' },
                  { icon: '💰', title: 'Live Balances', desc: 'Real-time token valuations' },
                  { icon: '📊', title: 'Analytics', desc: 'Advanced portfolio insights' }
                ].map((feature, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-2xl mb-2">{feature.icon}</div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { 
                  icon: '💰', 
                  label: 'Total Balance', 
                  value: '$24,569.42', 
                  color: 'from-blue-500 to-blue-600',
                  change: '+2.4%'
                },
                { 
                  icon: '📈', 
                  label: '24h Change', 
                  value: '+$542.36', 
                  color: 'from-green-500 to-green-600',
                  change: 'Today'
                },
                { 
                  icon: '🏦', 
                  label: 'DeFi TVL', 
                  value: '$8,569.17', 
                  color: 'from-purple-500 to-purple-600',
                  change: '3 Positions'
                },
                { 
                  icon: '🔗', 
                  label: 'Networks', 
                  value: '3 Chains', 
                  color: 'from-orange-500 to-orange-600',
                  change: 'Active'
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`bg-gradient-to-r ${stat.color} rounded-2xl p-4 text-white shadow-lg transition-transform hover:scale-105 cursor-pointer`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center text-lg backdrop-blur-sm">
                        {stat.icon}
                      </div>
                      <div>
                        <p className="text-sm text-white text-opacity-80">{stat.label}</p>
                        <h3 className="text-lg font-bold">{stat.value}</h3>
                      </div>
                    </div>
                    <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full">
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Portfolio & Transactions */}
              <div className="lg:col-span-2 flex flex-col space-y-6">
                {/* Portfolio Overview */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                  <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                      <span>📊</span>
                      <span>Portfolio Overview</span>
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">Your multi-chain token balances and distribution</p>
                  </div>
                  <div className="p-6">
                    <PortfolioOverview />
                  </div>
                </div>

                {/* Transaction History */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                  <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                      <span>📋</span>
                      <span>Transaction History</span>
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">Recent activity across all networks</p>
                  </div>
                  <div className="p-6">
                    <TransactionHistory />
                  </div>
                </div>
              </div>

              {/* Right Column - Token Search & DeFi */}
              <div className="flex flex-col space-y-6">
                {/* Token Search */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                  <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                      <span>🔍</span>
                      <span>Token Search</span>
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">Add custom tokens to track</p>
                  </div>
                  <div className="p-6">
                    <TokenSearch />
                  </div>
                </div>

                {/* DeFi Positions */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                  <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                      <span>🏦</span>
                      <span>DeFi Positions</span>
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">Lending, liquidity & yield farming</p>
                  </div>
                  <div className="p-6">
                    <DeFiPositions />
                  </div>
                </div>

                {/* Network Status */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
                  <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                    <span>🌐</span>
                    <span>Network Status</span>
                  </h3>
                  <div className="space-y-3">
                    {[
                      { chain: 'Ethereum', status: 'Active', gas: '25 Gwei', icon: '🔷' },
                      { chain: 'Polygon', status: 'Active', gas: '45 Gwei', icon: '🟣' },
                      { chain: 'Arbitrum', status: 'Active', gas: '0.1 Gwei', icon: '🔵' },
                      { chain: 'Optimism', status: 'Active', gas: '0.001 Gwei', icon: '🔴' }
                    ].map((network, index) => (
                      <div key={index} className="flex items-center justify-between bg-white bg-opacity-10 p-3 rounded-lg backdrop-blur-sm">
                        <div className="flex items-center space-x-3">
                          <span className="text-xl">{network.icon}</span>
                          <div>
                            <div className="font-medium">{network.chain}</div>
                            <div className="text-sm text-blue-200">{network.status}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono text-sm">{network.gas}</div>
                          <div className="text-xs text-blue-200">Gas Price</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section - Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {/* Yield Opportunities */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                  <span>🌱</span>
                  <span>Top Yield Opportunities</span>
                </h3>
                <div className="space-y-3">
                  {[
                    { protocol: 'Aave V3', apy: '4.2%', chain: 'Ethereum', risk: 'Low' },
                    { protocol: 'Curve Finance', apy: '8.5%', chain: 'Polygon', risk: 'Medium' },
                    { protocol: 'Uniswap V3', apy: '12.8%', chain: 'Arbitrum', risk: 'Medium' }
                  ].map((opp, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{opp.protocol}</div>
                        <div className="text-sm text-gray-600">{opp.chain} • {opp.risk} Risk</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">{opp.apy}</div>
                        <div className="text-xs text-gray-500">APY</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Portfolio Performance */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                  <span>📈</span>
                  <span>Portfolio Performance</span>
                </h3>
                <div className="space-y-4">
                  {[
                    { period: '24h', change: '+2.4%', value: '+$542.36' },
                    { period: '7d', change: '+5.8%', value: '+$1,245.89' },
                    { period: '30d', change: '+12.3%', value: '+$2,856.42' }
                  ].map((metric, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-gray-600">{metric.period}</span>
                      <div className="text-right">
                        <span className={`font-semibold ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                          {metric.change}
                        </span>
                        <div className="text-sm text-gray-500">{metric.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-lg">
                  🚀
                </div>
                <span className="text-xl font-bold text-gray-900">DeFi Dashboard</span>
              </div>
              <p className="text-gray-600 max-w-md">
                Advanced multi-chain portfolio tracker for DeFi enthusiasts. 
                Monitor your assets, track performance, and discover new opportunities across multiple networks.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Features</h4>
              <ul className="space-y-2 text-gray-600">
                <li>Multi-Chain Support</li>
                <li>Live Balance Tracking</li>
                <li>DeFi Position Monitoring</li>
                <li>Transaction History</li>
                <li>Yield Opportunity Discovery</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Supported Chains</h4>
              <ul className="space-y-2 text-gray-600">
                <li>Ethereum Mainnet</li>
                <li>Polygon PoS</li>
                <li>Arbitrum One</li>
                <li>Optimism</li>
                <li>Base</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>Built with modern web technologies for the decentralized future. Always exercise caution when interacting with DeFi protocols.</p>
            <p className="mt-2">© 2024 DeFi Portfolio Dashboard. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
import React from 'react';
import { useAccount } from 'wagmi';
import { useMultiChainTransactionHistory } from '../../hooks/useTransactionHistory';
import { mainnet, polygon, arbitrum, optimism, base } from 'wagmi/chains';

const TransactionHistory = () => {
  const { isConnected } = useAccount();
  const { transactions, loading, error, refetch, gasAnalytics } = useMultiChainTransactionHistory();

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'send': return '↗️';
      case 'receive': return '↙️';
      case 'swap': return '🔄';
      case 'defi': return '🏦';
      case 'contract': return '📄';
      default: return '💸';
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case 'send': return 'text-red-600 bg-red-50';
      case 'receive': return 'text-green-600 bg-green-50';
      case 'swap': return 'text-blue-600 bg-blue-50';
      case 'defi': return 'text-purple-600 bg-purple-50';
      case 'contract': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getChainExplorerUrl = (chainId, txHash) => {
    const explorers = {
      [mainnet.id]: `https://etherscan.io/tx/${txHash}`,
      [polygon.id]: `https://polygonscan.com/tx/${txHash}`,
      [arbitrum.id]: `https://arbiscan.io/tx/${txHash}`,
      [optimism.id]: `https://optimistic.etherscan.io/tx/${txHash}`,
      [base.id]: `https://basescan.org/tx/${txHash}`
    };
    return explorers[chainId] || `https://etherscan.io/tx/${txHash}`;
  };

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

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now - time) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  if (!isConnected) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <span>📋</span>
          <span>Transaction History</span>
        </h3>
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-4">📋</div>
          <p className="text-lg">Connect your wallet to view transaction history</p>
        </div>
      </div>
    );
  }

  if (loading && transactions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <span>📋</span>
          <span>Transaction History</span>
        </h3>
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <span>📋</span>
          <span>Transaction History</span>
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
      {/* Gas Analytics Summary */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold flex items-center space-x-2">
            <span>⛽</span>
            <span>Gas Analytics</span>
          </h3>
          <button 
            onClick={refetch}
            disabled={loading}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-3 py-2 rounded-lg disabled:opacity-50"
          >
            {loading ? '🔄 Updating...' : '🔄 Refresh'}
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">
              {gasAnalytics.totalTransactions}
            </div>
            <div className="text-sm text-gray-600">Total Transactions</div>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              ${gasAnalytics.totalValue.toFixed(2)}
            </div>
            <div className="text-sm text-gray-600">Total Value</div>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {gasAnalytics.failedTxCount}
            </div>
            <div className="text-sm text-gray-600">Failed Transactions</div>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {gasAnalytics.totalGasFee.toFixed(6)} ETH
            </div>
            <div className="text-sm text-gray-600">Total Gas Fees</div>
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold flex items-center space-x-2">
              <span>📋</span>
              <span>Recent Transactions</span>
            </h3>
            <span className="text-sm text-gray-600">
              {transactions.length} transactions
            </span>
          </div>
        </div>

        <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
          {transactions.length > 0 ? (
            transactions.slice(0, 20).map((tx) => {
              const chainInfo = getChainInfo(tx.chainId);
              return (
                <div key={tx.hash} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{getTransactionIcon(tx.type)}</div>
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="font-medium text-gray-900 capitalize">
                            {tx.type}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getTransactionColor(tx.type)}`}>
                            {tx.methodName}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full text-white ${chainInfo.color}`}>
                            {chainInfo.name}
                          </span>
                          {tx.protocol && (
                            <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                              {tx.protocol}
                            </span>
                          )}
                        </div>
                        
                        <div className="text-sm text-gray-600 space-y-1">
                          <div className="flex items-center space-x-2">
                            <span>From: </span>
                            <span className="font-mono text-xs">
                              {tx.from.slice(0, 8)}...{tx.from.slice(-6)}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs">
                            <span>{formatTimeAgo(tx.timestamp)}</span>
                            <span>•</span>
                            <span>Block #{tx.blockNumber}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`font-semibold ${
                        tx.type === 'receive' ? 'text-green-600' : 
                        tx.type === 'send' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {tx.tokenSymbol && tx.tokenAmount ? (
                          `${(parseFloat(tx.tokenAmount) / Math.pow(10, tx.tokenSymbol === 'USDC' || tx.tokenSymbol === 'USDT' ? 6 : 18)).toFixed(4)} ${tx.tokenSymbol}`
                        ) : tx.value !== '0' ? (
                          `${tx.valueETH.toFixed(4)} ETH`
                        ) : (
                          'Contract Call'
                        )}
                      </div>
                      
                      <div className="text-sm text-gray-600 mt-1">
                        Gas: {tx.gasFeeETH.toFixed(6)} ETH
                      </div>
                      
                      <a
                        href={getChainExplorerUrl(tx.chainId, tx.hash)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-xs text-blue-600 hover:text-blue-700 bg-blue-50 px-2 py-1 rounded"
                      >
                        View on Explorer →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-gray-500">
              <div className="text-4xl mb-4">📋</div>
              <p>No transactions found</p>
              <p className="text-sm mt-1">Your transaction history will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;
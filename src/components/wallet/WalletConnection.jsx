import React from ' useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useBalance, useDisconnect } from 'wagmi';
import { mainnet, polygon, arbitrum, optimism, base } from 'wagmi/chains';

const WalletConnection = () => {
  const { isConnected, address, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({
    address: address,
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getChainInfo = (chainId) => {
    const chains = {
      [mainnet.id]: { name: 'Ethereum', icon: '🔷', color: 'from-blue-500 to-blue-600' },
      [polygon.id]: { name: 'Polygon', icon: '🟣', color: 'from-purple-500 to-purple-600' },
      [arbitrum.id]: { name: 'Arbitrum', icon: '🔵', color: 'from-blue-400 to-cyan-500' },
      [optimism.id]: { name: 'Optimism', icon: '🔴', color: 'from-red-500 to-red-600' },
      [base.id]: { name: 'Base', icon: '🔵', color: 'from-blue-300 to-blue-400' },
    };
    return chains[chainId] || { name: 'Unknown', icon: '❓', color: 'from-gray-500 to-gray-600' };
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-3xl mx-auto mb-4 shadow-lg">
            🦊
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Connect Your Wallet
          </h3>
          <p className="text-gray-600 max-w-sm mx-auto">
            Connect your Web3 wallet to start tracking your multi-chain DeFi portfolio with real-time analytics
          </p>
        </div>
        <ConnectButton.Custom>
          {({ openConnectModal }) => (
            <button 
              onClick={openConnectModal}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-center space-x-3">
                <span className="text-2xl group-hover:animate-bounce">🚀</span>
                <span className="text-lg">Connect Wallet</span>
              </div>
            </button>
          )}
        </ConnectButton.Custom>
      </div>
    );
  }

  const chainInfo = getChainInfo(chain?.id);

  return (
    <div className={`bg-gradient-to-r ${chainInfo.color} border border-green-200 rounded-2xl p-6 text-white`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center text-white text-xl backdrop-blur-sm">
            ✅
          </div>
          <div>
            <h3 className="text-xl font-bold">Wallet Connected</h3>
            <p className="text-opacity-80">Ready to track your portfolio</p>
          </div>
        </div>
        <button 
          onClick={() => disconnect()}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 backdrop-blur-sm"
        >
          Disconnect
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 border border-white border-opacity-20">
          <div className="text-sm text-opacity-80 mb-1">Address</div>
          <div className="font-mono text-sm bg-white bg-opacity-10 px-3 py-2 rounded-lg">
            {address?.slice(0, 8)}...{address?.slice(-6)}
          </div>
        </div>

        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 border border-white border-opacity-20">
          <div className="text-sm text-opacity-80 mb-1">Network</div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold">{chainInfo.name}</span>
            <span className="text-xl">{chainInfo.icon}</span>
          </div>
        </div>

        {balance && (
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 border border-white border-opacity-20">
            <div className="text-sm text-opacity-80 mb-1">Balance</div>
            <div className="font-bold">
              {Number(balance.formatted).toFixed(4)} {balance.symbol}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletConnection;
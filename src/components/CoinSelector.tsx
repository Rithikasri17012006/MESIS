import { motion } from 'framer-motion';
import { Search, TrendingUp } from 'lucide-react';
import { CoinData } from '../types';

interface CoinSelectorProps {
  coins: CoinData[];
  selectedCoin: CoinData;
  onSelectCoin: (coin: CoinData) => void;
}

export function CoinSelector({ coins, selectedCoin, onSelectCoin }: CoinSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search meme coins..."
              className="w-full bg-gray-800/50 border border-gray-700 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-gray-400">Trending Now</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {coins.filter(c => c.trending).map((coin, index) => (
            <motion.button
              key={coin.id}
              onClick={() => onSelectCoin(coin)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`
                relative p-4 rounded-xl border-2 transition-all duration-300
                ${selectedCoin.id === coin.id
                  ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500 shadow-lg shadow-purple-500/20'
                  : 'bg-gray-800/50 border-gray-700 hover:border-purple-500/50'
                }
              `}
            >
              {selectedCoin.id === coin.id && (
                <motion.div
                  layoutId="selected-coin"
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl"
                />
              )}

              <div className="relative">
                <div className="text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-white font-semibold text-sm">{coin.symbol}</h3>
                    {coin.trending && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                      />
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{coin.name}</p>
                  <div className="flex items-center gap-1">
                    <span className={`text-xs font-bold ${coin.mentionsGrowth > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {coin.mentionsGrowth > 0 ? '+' : ''}{coin.mentionsGrowth}%
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

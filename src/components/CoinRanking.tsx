import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, Zap } from 'lucide-react';
import { CoinData } from '../types';

interface CoinRankingProps {
  coins: CoinData[];
}

export function CoinRanking({ coins }: CoinRankingProps) {
  const getRiskBadge = (risk: CoinData['risk']) => {
    const styles = {
      low: 'bg-green-500/20 text-green-400 border-green-500/30',
      medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      high: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return styles[risk];
  };

  const sortedCoins = [...coins].sort((a, b) => b.mentionsGrowth - a.mentionsGrowth);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-xl rounded-3xl p-6 border border-gray-700/50 shadow-2xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Top Opportunities</h2>
          <p className="text-sm text-gray-400">Ranked by growth potential</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-purple-400" />
        </div>
      </div>

      <div className="space-y-3">
        {sortedCoins.map((coin, index) => (
          <motion.div
            key={coin.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                  #{index + 1}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-white font-semibold">{coin.name}</h3>
                  <span className="text-gray-400 text-sm">{coin.symbol}</span>
                  {coin.trending && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Zap className="w-4 h-4 text-yellow-400" />
                    </motion.div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getRiskBadge(coin.risk)}`}>
                    {coin.risk.toUpperCase()}
                  </span>
                  <span className="text-xs text-gray-400">
                    BAS: {coin.bas}
                  </span>
                  <span className="text-xs text-gray-400">
                    NVI: {coin.nvi}
                  </span>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <div className={`text-lg font-bold ${coin.mentionsGrowth > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {coin.mentionsGrowth > 0 ? '+' : ''}{coin.mentionsGrowth}%
                </div>
                <div className="text-xs text-gray-400">Growth</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

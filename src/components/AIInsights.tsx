import { motion } from 'framer-motion';
import { Brain, Sparkles } from 'lucide-react';
import { CoinData } from '../types';

interface AIInsightsProps {
  coin: CoinData;
}

export function AIInsights({ coin }: AIInsightsProps) {
  const generateInsights = (coin: CoinData): string[] => {
    const insights: string[] = [];

    if (coin.stage === 'discovery') {
      insights.push('Early-stage growth detected with low bot activity');
      insights.push('Organic community engagement is building momentum');
    } else if (coin.stage === 'acceleration') {
      insights.push('Trend spreading rapidly across multiple communities');
      insights.push('Positive sentiment indicators with authentic engagement');
    } else if (coin.stage === 'peak') {
      insights.push('Maximum hype reached - exercise extreme caution');
      insights.push('High bot amplification detected - potential manipulation risk');
    } else if (coin.stage === 'decay') {
      insights.push('Interest declining rapidly - exit signals present');
      insights.push('Community engagement dropping significantly');
    }

    if (coin.bas < 30) {
      insights.push('Bot activity is minimal - authentic community growth');
    } else if (coin.bas > 60) {
      insights.push('Warning: High artificial amplification detected');
    }

    if (coin.nvi > 80) {
      insights.push('Viral spread velocity is exceptionally high');
    }

    return insights;
  };

  const insights = generateInsights(coin);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-gradient-to-br from-indigo-900/30 to-gray-900/50 backdrop-blur-xl rounded-3xl p-6 border border-indigo-500/30 shadow-2xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
          <Brain className="w-6 h-6 text-indigo-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">AI Intelligence</h2>
          <p className="text-sm text-indigo-300">Real-time analysis</p>
        </div>
      </div>

      <div className="space-y-3">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
            className="flex items-start gap-3 bg-gray-800/50 rounded-xl p-4 border border-gray-700/50"
          >
            <motion.div
              animate={{
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <Sparkles className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
            </motion.div>
            <p className="text-sm text-gray-300 leading-relaxed">{insight}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 pt-6 border-t border-gray-700/50"
      >
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>Confidence Level</span>
          <span className="text-indigo-400 font-semibold">87%</span>
        </div>
        <div className="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '87%' }}
            transition={{ duration: 1, delay: 1.2 }}
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

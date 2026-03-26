import { motion } from 'framer-motion';
import { Bot, Zap, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

interface MetricsCardsProps {
  bas: number;
  nvi: number;
  sentiment: number;
}

function CircularGauge({ value, color }: { value: number; color: string }) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg className="transform -rotate-90 w-32 h-32">
        <circle
          cx="64"
          cy="64"
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-gray-700"
        />
        <motion.circle
          cx="64"
          cy="64"
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={color}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-3xl font-bold text-white"
        >
          {value}
        </motion.span>
      </div>
    </div>
  );
}

function WaveIndicator({ value }: { value: number }) {
  return (
    <div className="relative h-24 w-full overflow-hidden rounded-lg bg-gray-800/50">
      <motion.div
        animate={{
          x: [-100, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0"
      >
        <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
          <motion.path
            d="M0,50 Q25,20 50,50 T100,50 T150,50 T200,50"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-3xl font-bold text-white">{value}</div>
          <div className="text-xs text-cyan-400">Rising Fast</div>
        </motion.div>
      </div>
    </div>
  );
}

export function MetricsCards({ bas, nvi, sentiment }: MetricsCardsProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const basColor = bas < 30 ? 'text-green-500' : bas < 60 ? 'text-yellow-500' : 'text-red-500';
  const basLabel = bas < 30 ? 'Low Risk' : bas < 60 ? 'Moderate' : 'High Risk';

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.02, y: -5 }}
        className="bg-gradient-to-br from-purple-900/30 to-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30 shadow-xl hover:shadow-purple-500/20 transition-all duration-300"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
            <Bot className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h3 className="text-sm text-gray-400 uppercase tracking-wide">Bot Amplification</h3>
            <p className="text-xs text-purple-400 font-medium">{basLabel}</p>
          </div>
        </div>

        {mounted && <CircularGauge value={bas} color={basColor} />}

        <p className="text-xs text-gray-400 text-center mt-4">
          Measures artificial engagement patterns
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        whileHover={{ scale: 1.02, y: -5 }}
        className="bg-gradient-to-br from-cyan-900/30 to-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/30 shadow-xl hover:shadow-cyan-500/20 transition-all duration-300"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Zap className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-sm text-gray-400 uppercase tracking-wide">Narrative Velocity</h3>
            <p className="text-xs text-cyan-400 font-medium">Spread Speed</p>
          </div>
        </div>

        {mounted && <WaveIndicator value={nvi} />}

        <p className="text-xs text-gray-400 text-center mt-4">
          Tracks viral spread across communities
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.02, y: -5 }}
        className="bg-gradient-to-br from-pink-900/30 to-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-pink-500/30 shadow-xl hover:shadow-pink-500/20 transition-all duration-300"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center">
            <Heart className="w-6 h-6 text-pink-400" />
          </div>
          <div>
            <h3 className="text-sm text-gray-400 uppercase tracking-wide">Sentiment Trend</h3>
            <p className="text-xs text-pink-400 font-medium">Community Vibe</p>
          </div>
        </div>

        <div className="relative h-24">
          <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
            <motion.path
              d="M0,80 L40,60 L80,40 L120,30 L160,20 L200,15"
              fill="none"
              stroke="url(#sentimentGradient)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <motion.path
              d="M0,80 L40,60 L80,40 L120,30 L160,20 L200,15 L200,100 L0,100 Z"
              fill="url(#sentimentGradient)"
              opacity="0.2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.2 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            <defs>
              <linearGradient id="sentimentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute top-2 right-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 }}
              className="text-2xl font-bold text-white"
            >
              {sentiment}%
            </motion.div>
          </div>
        </div>

        <p className="text-xs text-gray-400 text-center mt-4">
          Overall community sentiment score
        </p>
      </motion.div>
    </div>
  );
}

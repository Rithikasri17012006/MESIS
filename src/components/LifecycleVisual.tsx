import { motion } from 'framer-motion';
import { Zap, TrendingUp, Flame, TrendingDown } from 'lucide-react';
import { LifecycleStage } from '../types';

interface LifecycleVisualProps {
  currentStage: LifecycleStage;
}

const stages = [
  {
    id: 'discovery' as LifecycleStage,
    label: 'Discovery',
    icon: Zap,
    color: 'from-cyan-500 to-blue-500',
    glowColor: 'cyan',
    description: 'Early mentions & growing awareness'
  },
  {
    id: 'acceleration' as LifecycleStage,
    label: 'Acceleration',
    icon: TrendingUp,
    color: 'from-green-500 to-emerald-500',
    glowColor: 'green',
    description: 'Rapid growth & viral spread'
  },
  {
    id: 'peak' as LifecycleStage,
    label: 'Peak Frenzy',
    icon: Flame,
    color: 'from-orange-500 to-red-500',
    glowColor: 'orange',
    description: 'Maximum hype & high risk'
  },
  {
    id: 'decay' as LifecycleStage,
    label: 'Decay',
    icon: TrendingDown,
    color: 'from-purple-500 to-pink-500',
    glowColor: 'purple',
    description: 'Declining interest & activity'
  }
];

export function LifecycleVisual({ currentStage }: LifecycleVisualProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-2xl"
    >
      <h2 className="text-2xl font-bold text-white mb-8 text-center">
        Hype Lifecycle Stage
      </h2>

      <div className="relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stages.map((stage, index) => {
            const isActive = stage.id === currentStage;
            const Icon = stage.icon;

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                <motion.div
                  animate={isActive ? {
                    scale: [1, 1.05, 1],
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`
                    relative p-6 rounded-2xl border-2 transition-all duration-300
                    ${isActive
                      ? `border-${stage.glowColor}-500 bg-gradient-to-br ${stage.color} shadow-2xl`
                      : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                    }
                  `}
                  style={isActive ? {
                    boxShadow: `0 0 40px rgba(${stage.glowColor === 'cyan' ? '34, 211, 238' : stage.glowColor === 'green' ? '34, 197, 94' : stage.glowColor === 'orange' ? '249, 115, 22' : '168, 85, 247'}, 0.4)`
                  } : {}}
                >
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg"
                    >
                      <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                    </motion.div>
                  )}

                  <div className={`
                    w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center
                    ${isActive ? 'bg-white/20' : 'bg-gray-700/50'}
                  `}>
                    <Icon className={`w-8 h-8 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  </div>

                  <h3 className={`text-center font-bold mb-2 ${isActive ? 'text-white' : 'text-gray-300'}`}>
                    {stage.label}
                  </h3>

                  <p className={`text-xs text-center ${isActive ? 'text-white/80' : 'text-gray-400'}`}>
                    {stage.description}
                  </p>
                </motion.div>

                {index < stages.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-gray-600 to-transparent" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendDataPoint } from '../types';

interface TrendGraphProps {
  data: TrendDataPoint[];
}

export function TrendGraph({ data }: TrendGraphProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-xl rounded-3xl p-6 border border-gray-700/50 shadow-2xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Mention Trends</h2>
          <p className="text-sm text-gray-400">Last 24 hours</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
          <span className="text-sm text-gray-300">Activity</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorMentions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
          <XAxis
            dataKey="time"
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '12px',
              color: '#fff'
            }}
          />
          <Area
            type="monotone"
            dataKey="mentions"
            stroke="#a855f7"
            strokeWidth={3}
            fill="url(#colorMentions)"
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-700/50">
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-400">7.2K</div>
          <div className="text-xs text-gray-400 mt-1">Peak Mentions</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-pink-400">+234%</div>
          <div className="text-xs text-gray-400 mt-1">24h Growth</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-cyan-400">15.2K</div>
          <div className="text-xs text-gray-400 mt-1">Total Today</div>
        </div>
      </div>
    </motion.div>
  );
}

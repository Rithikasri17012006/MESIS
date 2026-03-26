import { useState } from 'react';
import { motion } from 'framer-motion';
import { Hero } from './components/Hero';
import { CoinSelector } from './components/CoinSelector';
import { LifecycleVisual } from './components/LifecycleVisual';
import { MetricsCards } from './components/MetricsCards';
import { AlertSystem } from './components/AlertSystem';
import { TrendGraph } from './components/TrendGraph';
import { CoinRanking } from './components/CoinRanking';
import { AIInsights } from './components/AIInsights';
import { mockCoins, mockAlerts, mockTrendData } from './data/mockData';

function App() {
  const [selectedCoin, setSelectedCoin] = useState(mockCoins[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]" />

      <div className="relative z-10">
        <AlertSystem alerts={mockAlerts} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Hero />

          <CoinSelector
            coins={mockCoins}
            selectedCoin={selectedCoin}
            onSelectCoin={setSelectedCoin}
          />

          <div className="mb-8">
            <LifecycleVisual currentStage={selectedCoin.stage} />
          </div>

          <MetricsCards
            bas={selectedCoin.bas}
            nvi={selectedCoin.nvi}
            sentiment={selectedCoin.sentiment}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <TrendGraph data={mockTrendData} />
            <AIInsights coin={selectedCoin} />
          </div>

          <CoinRanking coins={mockCoins} />

          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16 text-center text-gray-500 text-sm pb-8"
          >
            <p>MemeRadar Intelligence System</p>
            <p className="mt-1">Detecting hype patterns before they explode</p>
          </motion.footer>
        </div>
      </div>
    </div>
  );
}

export default App;

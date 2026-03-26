import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, X } from 'lucide-react';
import { Alert } from '../types';
import { useState, useEffect } from 'react';

interface AlertSystemProps {
  alerts: Alert[];
}

export function AlertSystem({ alerts }: AlertSystemProps) {
  const [visibleAlerts, setVisibleAlerts] = useState<Alert[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (alerts.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % alerts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [alerts.length]);

  useEffect(() => {
    if (alerts[currentIndex]) {
      setVisibleAlerts([alerts[currentIndex]]);
    }
  }, [currentIndex, alerts]);

  const removeAlert = (id: string) => {
    setVisibleAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const getAlertStyles = (type: Alert['type']) => {
    switch (type) {
      case 'danger':
        return {
          bg: 'bg-gradient-to-r from-red-900/40 to-pink-900/40',
          border: 'border-red-500/50',
          text: 'text-red-300',
          glow: 'shadow-red-500/20',
          icon: AlertTriangle
        };
      case 'warning':
        return {
          bg: 'bg-gradient-to-r from-yellow-900/40 to-orange-900/40',
          border: 'border-yellow-500/50',
          text: 'text-yellow-300',
          glow: 'shadow-yellow-500/20',
          icon: AlertTriangle
        };
      case 'info':
        return {
          bg: 'bg-gradient-to-r from-blue-900/40 to-cyan-900/40',
          border: 'border-blue-500/50',
          text: 'text-blue-300',
          glow: 'shadow-blue-500/20',
          icon: Info
        };
    }
  };

  return (
    <div className="fixed top-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)]">
      <AnimatePresence mode="popLayout">
        {visibleAlerts.map((alert) => {
          const styles = getAlertStyles(alert.type);
          const Icon = styles.icon;

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`
                ${styles.bg} ${styles.border} ${styles.glow}
                backdrop-blur-xl rounded-2xl p-4 border-2 shadow-2xl mb-4
              `}
            >
              <div className="flex items-start gap-3">
                <motion.div
                  animate={alert.type === 'danger' ? {
                    scale: [1, 1.2, 1],
                  } : {}}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`
                    w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                    ${alert.type === 'danger' ? 'bg-red-500/20' : alert.type === 'warning' ? 'bg-yellow-500/20' : 'bg-blue-500/20'}
                  `}
                >
                  <Icon className={`w-5 h-5 ${styles.text}`} />
                </motion.div>

                <div className="flex-1 min-w-0">
                  <p className={`${styles.text} text-sm font-medium leading-relaxed`}>
                    {alert.message}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </p>
                </div>

                <button
                  onClick={() => removeAlert(alert.id)}
                  className="text-gray-400 hover:text-white transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

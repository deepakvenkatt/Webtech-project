import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export interface TrackingStep {
  id: string;
  label: string;
  icon: string;
  completed: boolean;
  active: boolean;
}

interface OrderTrackingProps {
  isDarkMode: boolean;
  steps: TrackingStep[];
  setSteps: React.Dispatch<React.SetStateAction<TrackingStep[]>>;
  hasInitialized: boolean;
  setHasInitialized: React.Dispatch<React.SetStateAction<boolean>>;
}

export const OrderTracking: React.FC<OrderTrackingProps> = ({ isDarkMode, steps, setSteps, hasInitialized, setHasInitialized }) => {

  // Simulate order progress
  React.useEffect(() => {
    if (hasInitialized) return;
    
    setHasInitialized(true);
    const intervals = [3000, 11000, 19000, 27000, 32000];
    
    intervals.forEach((delay, index) => {
      setTimeout(() => {
        setSteps(prev => {
          const newSteps = [...prev];
          if (index > 0) {
            newSteps[index - 1].completed = true;
            newSteps[index - 1].active = false;
          }
          newSteps[index].active = true;
          return newSteps;
        });
      }, delay);
    });

    // Mark step 4 complete and step 5 active (but not completed yet)
    setTimeout(() => {
      setSteps(prev => {
        const newSteps = [...prev];
        newSteps[4].completed = true;
        newSteps[4].active = false;
        newSteps[5].active = true;
        return newSteps;
      });
    }, 62000);

    // Mark step 5 as completed after 60 seconds (1 minute)
    setTimeout(() => {
      setSteps(prev => {
        const newSteps = [...prev];
        newSteps[5].completed = true;
        return newSteps;
      });
    }, 122000);
  }, [hasInitialized, setSteps, setHasInitialized]);

  return (
    <div className={cn(
      'rounded-2xl p-6 mb-8',
      isDarkMode ? 'bg-gray-800' : 'bg-white'
    )}>
      <h3 className="font-bold text-lg mb-8">Track Your Order</h3>
      
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute left-5 top-0 bottom-0 w-1 bg-gray-200 dark:bg-gray-700" />
        
        {/* Progress Filled Line */}
        <motion.div
          className="absolute left-5 top-0 w-1 bg-gradient-to-b from-accent to-primary"
          initial={{ height: '0%' }}
          animate={{ 
            height: steps.every(s => s.completed) ? '100%' : 
                    steps.filter(s => s.completed).length > 0 ? 
                    `${(steps.filter(s => s.completed).length / steps.length) * 100}%` : '0%'
          }}
          transition={{ duration: 0.5 }}
        />

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative pl-16 flex items-start"
            >
              {/* Step Circle */}
              <motion.div
                className={cn(
                  'absolute left-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold -translate-x-2.5',
                  step.completed
                    ? 'bg-accent text-white'
                    : step.active
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                )}
                animate={step.active ? { scale: [1, 1.1, 1] } : {}}
                transition={step.active ? { duration: 0.8, repeat: Infinity } : {}}
              >
                {step.completed ? <CheckCircle2 className="w-5 h-5" /> : step.icon}
              </motion.div>

              {/* Step Info */}
              <div className="flex-1">
                <p className={cn(
                  'font-bold text-sm',
                  step.completed ? 'text-accent' : step.active ? 'text-primary' : 'text-gray-600 dark:text-gray-400'
                )}>
                  {step.label}
                </p>
                
                {step.completed && !step.active && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-gray-500 dark:text-gray-400 mt-1"
                  >
                    ✓ Completed
                  </motion.p>
                )}
                
                {step.active && !step.completed && index < steps.length - 1 && (
                  <motion.div
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="text-xs text-primary font-semibold mt-1"
                  >
                    In Progress...
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

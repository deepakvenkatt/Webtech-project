import React from 'react';
import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { CartItem } from '../types';
import { OrderTracking, TrackingStep } from './OrderTracking';
import { cn } from '../lib/utils';

interface OrderSuccessPageProps {
  items: CartItem[];
  total: number;
  onBackHome: () => void;
  isDarkMode: boolean;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({
  items,
  total,
  onBackHome,
  isDarkMode
}) => {
  const [orderNumber] = React.useState(() => 
    `QB${Math.random().toString(36).substring(2, 9).toUpperCase()}`
  );
  const [showTracking, setShowTracking] = React.useState(false);
  const [steps, setSteps] = React.useState<TrackingStep[]>([
    { id: 'placed', label: 'Order Placed', icon: '✓', completed: true, active: true },
    { id: 'preparing', label: 'Order Preparing', icon: '👨‍🍳', completed: false, active: false },
    { id: 'assigned', label: 'Agent Assigned', icon: '🚗', completed: false, active: false },
    { id: 'picked', label: 'Order Picked Up', icon: '📦', completed: false, active: false },
    { id: 'delivery', label: 'Out for Delivery', icon: '🚚', completed: false, active: false },
    { id: 'delivered', label: 'Delivered', icon: '🏠', completed: false, active: false },
  ]);
  const [hasInitialized, setHasInitialized] = React.useState(false);

  return (
    <div className={cn(
      'min-h-screen flex flex-col items-center justify-center',
      isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    )}>
      <div className="max-w-md w-full px-4">
        {!showTracking ? (
          <>
            {/* Success Animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="mb-8 flex justify-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 blur-xl"
                />
                <CheckCircle2 className="w-24 h-24 text-accent relative z-10" />
              </div>
            </motion.div>

            {/* Success Message */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl font-black mb-2">Order Placed Successfully!</h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Your delicious food is being prepared
              </p>
            </motion.div>

            {/* Order Number */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className={cn(
                'rounded-2xl p-6 mb-6 border-2',
                isDarkMode 
                  ? 'bg-gray-800 border-accent/30' 
                  : 'bg-gradient-to-br from-accent/10 to-transparent border-accent/30'
              )}
            >
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Order Number</p>
              <p className="text-3xl font-black text-accent">{orderNumber}</p>
              <p className="text-gray-600 dark:text-gray-400 text-xs mt-3">
                Check your email for more details
              </p>
            </motion.div>

            {/* Order Details */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className={cn(
                'rounded-2xl p-6 mb-6',
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              )}
            >
              <h3 className="font-bold text-lg mb-4">Order Details</h3>

              {/* Items */}
              <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <div className="flex-1">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between text-lg font-bold">
                <span>Order Total</span>
                <span className="text-primary">₹{total}</span>
              </div>
            </motion.div>

            {/* Delivery Info */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-3 mb-8"
            >
              <div className={cn(
                'rounded-xl p-4 flex items-start gap-3',
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              )}>
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Estimated Delivery</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    30 - 45 minutes
                  </p>
                </div>
              </div>

              <div className={cn(
                'rounded-xl p-4 flex items-start gap-3',
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              )}>
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Delivery Address</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Your registered address
                  </p>
                </div>
              </div>

              <div className={cn(
                'rounded-xl p-4 flex items-start gap-3',
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              )}>
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Need Help?</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Call us at +91 8888 888 888
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="space-y-3 mt-8"
            >
              <button
                onClick={onBackHome}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-primary/20"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => setShowTracking(true)}
                className={cn(
                  'w-full py-4 font-bold rounded-xl transition-all active:scale-95',
                  isDarkMode
                    ? 'bg-gray-800 hover:bg-gray-700'
                    : 'bg-gray-200 hover:bg-gray-300'
                )}
              >
                Track Order
              </button>
            </motion.div>

            {/* Celebration Confetti */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-8 text-center text-4xl"
            >
              🎉
            </motion.div>
          </>
        ) : (
          <>
            {/* Tracking View */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <OrderTracking 
                isDarkMode={isDarkMode} 
                steps={steps}
                setSteps={setSteps}
                hasInitialized={hasInitialized}
                setHasInitialized={setHasInitialized}
              />
            </motion.div>

            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6"
            >
              <button
                onClick={() => setShowTracking(false)}
                className={cn(
                  'w-full py-4 font-bold rounded-xl transition-all active:scale-95',
                  isDarkMode
                    ? 'bg-gray-800 hover:bg-gray-700'
                    : 'bg-gray-200 hover:bg-gray-300'
                )}
              >
                Back to Order
              </button>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

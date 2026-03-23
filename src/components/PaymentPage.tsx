import React from 'react';
import { ArrowLeft, Check, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { CartItem, User } from '../types';
import { cn } from '../lib/utils';

interface PaymentPageProps {
  items: CartItem[];
  onBack: () => void;
  onPaymentSuccess: () => void;
  isDarkMode: boolean;
  user?: User | null;
}

export const PaymentPage: React.FC<PaymentPageProps> = ({
  items,
  onBack,
  onPaymentSuccess,
  isDarkMode,
  user
}) => {
  const [selectedPayment, setSelectedPayment] = React.useState<string>('google-pay');
  const [isProcessing, setIsProcessing] = React.useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = items.length > 0 ? 40 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  const paymentMethods = [
    { id: 'google-pay', name: 'Google Pay', icon: '🔵', category: 'UPI Payments', recommended: true },
    { id: 'phonepe', name: 'PhonePe', icon: '📱', category: 'UPI Payments' },
    { id: 'bhim', name: 'BHIM', icon: '🏦', category: 'UPI Payments' },
    { id: 'credit-card', name: 'Credit & Debit Cards', icon: '💳', category: 'Cards' },
    { id: 'wallet', name: 'Digital Wallet', icon: '👛', category: 'Wallet' },
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    onPaymentSuccess();
  };

  return (
    <div className={cn(
      'min-h-screen',
      isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    )}>
      {/* Header */}
      <div className={cn(
        'sticky top-0 z-50 border-b',
        isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      )}>
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold ml-4">Payment Options</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Delivery Address */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'rounded-2xl p-4 mb-8',
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            )}
          >
            <h3 className="font-bold text-lg mb-4">Delivery Details</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Delivery Address</p>
                  <p className="font-semibold">{user.address || 'Not provided'}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Contact Number</p>
                  <p className="font-semibold">{user.phone || 'Not provided'}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Savings Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent/10 border border-accent/20 rounded-xl p-4 mb-8"
        >
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-accent" />
            <div>
              <p className="text-sm font-bold text-accent">Save more with payment offers</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">View exclusive cashback & discounts</p>
            </div>
          </div>
        </motion.div>

        {/* Payment Methods */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm mb-8">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-bold text-lg">UPI Payments, now 3X Faster</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Unlock faster UPI with SWIGGY UPI</p>
          </div>

          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {paymentMethods.map((method) => (
              <motion.label
                key={method.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={cn(
                  'flex items-center p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors',
                  selectedPayment === method.id && 'bg-primary/5 dark:bg-primary/10'
                )}
              >
                <input
                  type="radio"
                  name="payment-method"
                  value={method.id}
                  checked={selectedPayment === method.id}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="w-5 h-5 text-primary"
                />
                <span className="text-2xl ml-4">{method.icon}</span>
                <div className="flex-1 ml-4">
                  <p className="font-bold text-sm">{method.name}</p>
                  {method.recommended && (
                    <span className="inline-block bg-accent text-white text-xs px-2 py-0.5 rounded mt-1 font-bold">
                      FASTEST
                    </span>
                  )}
                </div>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'rounded-2xl p-6 mb-8',
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          )}
        >
          <h3 className="font-bold text-lg mb-4">Order Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
              <span className="font-semibold">₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Delivery Fee</span>
              <span className="font-semibold">₹{deliveryFee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Taxes</span>
              <span className="font-semibold">₹{tax}</span>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between text-lg">
              <span className="font-bold">Grand Total</span>
              <span className="font-bold text-primary">₹{total}</span>
            </div>
          </div>
        </motion.div>

        {/* Items Preview */}
        <div className={cn(
          'rounded-2xl p-4 mb-8',
          isDarkMode ? 'bg-gray-800' : 'bg-white'
        )}>
          <h4 className="font-bold mb-3">Items ({items.length})</h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  {item.name} x {item.quantity}
                </span>
                <span className="font-semibold">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pay Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-white from-90% to-transparent dark:from-gray-900 px-4 py-6 flex justify-center">
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={cn(
            'px-16 py-3 rounded-xl font-bold text-white text-base transition-all active:scale-95 min-w-fit',
            isProcessing
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg shadow-primary/20'
          )}
        >
          {isProcessing ? 'Processing Payment...' : `Pay ₹${total}`}
        </button>
      </div>
    </div>
  );
};

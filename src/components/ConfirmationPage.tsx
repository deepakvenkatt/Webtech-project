import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface ConfirmationPageProps {
  onBackToHome: () => void;
  isDarkMode: boolean;
}

export const ConfirmationPage: React.FC<ConfirmationPageProps> = ({ onBackToHome, isDarkMode }) => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          "max-w-md w-full p-10 rounded-3xl card-shadow text-center",
          isDarkMode ? "bg-gray-800" : "bg-white"
        )}
      >
        <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle className="w-12 h-12 text-accent" />
        </div>
        
        <h2 className="text-3xl font-black mb-4">Order Confirmed!</h2>
        <p className="text-gray-500 mb-8">
          Your delicious meal is being prepared and will be delivered to you shortly.
        </p>

        <div className={cn(
          "p-6 rounded-2xl mb-8 text-left space-y-3",
          isDarkMode ? "bg-gray-900" : "bg-gray-50"
        )}>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Order ID</span>
            <span className="font-bold">#QB-827391</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Estimated Delivery</span>
            <span className="font-bold">35 mins</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Payment Status</span>
            <span className="font-bold text-accent">Paid Online</span>
          </div>
        </div>

        <button 
          onClick={onBackToHome}
          className="w-full py-4 gradient-btn rounded-xl flex items-center justify-center group"
        >
          Back to Home
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
};

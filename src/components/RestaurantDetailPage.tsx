import React from 'react';
import { Star, Clock, Info, CheckCircle2, ShoppingCart, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Restaurant, MenuItem } from '../types';
import { cn } from '../lib/utils';

interface RestaurantDetailPageProps {
  restaurant: Restaurant;
  onBack: () => void;
  onAddToCart: (item: MenuItem) => void;
  isDarkMode: boolean;
}

export const RestaurantDetailPage: React.FC<RestaurantDetailPageProps> = ({
  restaurant,
  onBack,
  onAddToCart,
  isDarkMode
}) => {
  return (
    <div className="pb-20">
      <div className="max-w-4xl mx-auto px-4 pt-8">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-500 hover:text-primary mb-6 transition-colors font-bold"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Restaurants
        </button>

        {/* Header */}
        <div className={cn(
          "p-8 rounded-3xl card-shadow mb-10",
          isDarkMode ? "bg-gray-800" : "bg-white"
        )}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl font-black mb-2">{restaurant.name}</h1>
              <p className="text-gray-500 mb-4">{restaurant.cuisines.join(', ')}</p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center bg-accent px-2 py-1 rounded text-white text-sm font-bold">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  {restaurant.rating}
                </div>
                <div className="flex items-center text-gray-500 text-sm font-bold">
                  <Clock className="w-4 h-4 mr-1" />
                  {restaurant.deliveryTime}
                </div>
                <div className="text-gray-500 text-sm font-bold">
                  ₹{restaurant.costForTwo} for two
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end">
              {restaurant.offer && (
                <div className="bg-secondary/10 text-secondary px-4 py-2 rounded-xl border border-secondary/20 font-black text-sm mb-2">
                  {restaurant.offer}
                </div>
              )}
              <div className="flex items-center text-accent text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 mr-1" />
                FSSAI Licensed
              </div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-8">
          <h2 className="text-2xl font-black flex items-center">
            Menu
            <span className="ml-3 text-sm font-bold text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-lg">
              {restaurant.menu.length} Items
            </span>
          </h2>

          <div className="space-y-6">
            {restaurant.menu.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "p-6 rounded-2xl card-shadow flex justify-between items-center group",
                  isDarkMode ? "bg-gray-800" : "bg-white"
                )}
              >
                <div className="flex-1 pr-8">
                  <div className={cn(
                    "w-4 h-4 border-2 flex items-center justify-center mb-2",
                    item.isVeg ? "border-accent" : "border-secondary"
                  )}>
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      item.isVeg ? "bg-accent" : "bg-secondary"
                    )} />
                  </div>
                  <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                  <p className="text-primary font-black mb-2">₹{item.price}</p>
                  <p className="text-gray-500 text-sm line-clamp-2">{item.description}</p>
                </div>
                
                <div className="relative">
                  <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-lg">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <button 
                    onClick={() => onAddToCart(item)}
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white dark:bg-primary text-primary dark:text-white font-black px-6 py-2 rounded-xl shadow-xl border-2 border-primary hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-primary transition-all active:scale-90 flex items-center whitespace-nowrap"
                  >
                    ADD <ShoppingCart className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

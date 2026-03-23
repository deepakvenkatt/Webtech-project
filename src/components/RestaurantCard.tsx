import React from 'react';
import { Star, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Restaurant } from '../types';
import { cn } from '../lib/utils';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
  isDarkMode: boolean;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onClick, isDarkMode }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={onClick}
      className={cn(
        "group cursor-pointer rounded-2xl overflow-hidden card-shadow transition-colors duration-300",
        isDarkMode ? "bg-gray-800" : "bg-white"
      )}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {restaurant.offer && (
          <div className="absolute top-4 left-0 bg-secondary text-white px-3 py-1 text-xs font-bold rounded-r-lg shadow-lg">
            {restaurant.offer}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className={cn("font-bold text-lg leading-tight", isDarkMode ? "text-white" : "text-gray-900")}>
            {restaurant.name}
          </h3>
          <div className="flex items-center bg-accent px-1.5 py-0.5 rounded text-white text-xs font-bold">
            <Star className="w-3 h-3 fill-current mr-1" />
            {restaurant.rating}
          </div>
        </div>
        
        <p className="text-gray-500 text-sm mb-3 line-clamp-1">
          {restaurant.cuisines.join(', ')}
        </p>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center text-gray-500 text-xs font-medium">
            <Clock className="w-3.5 h-3.5 mr-1" />
            {restaurant.deliveryTime}
          </div>
          <div className="text-gray-500 text-xs font-medium">
            ₹{restaurant.costForTwo} for two
          </div>
        </div>
      </div>
    </motion.div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { CATEGORIES, RESTAURANTS } from '../mockData';
import { RestaurantCard } from './RestaurantCard';
import { Search, MapPin, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface HomePageProps {
  onRestaurantClick: (id: string) => void;
  onCategoryClick: (category: string) => void;
  isDarkMode: boolean;
  selectedCategory?: string | null;
}

export const HomePage: React.FC<HomePageProps> = ({ onRestaurantClick, onCategoryClick, isDarkMode, selectedCategory }) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [locationQuery, setLocationQuery] = React.useState('');
  const [failedImages, setFailedImages] = React.useState<Set<string>>(new Set());
  const [activeFilters, setActiveFilters] = React.useState<Set<string>>(new Set());

  const toggleFilter = (filter: string) => {
    const newFilters = new Set(activeFilters);
    if (newFilters.has(filter)) {
      newFilters.delete(filter);
    } else {
      newFilters.add(filter);
    }
    setActiveFilters(newFilters);
  };

  // Filter restaurants based on selected category and search
  let filteredRestaurants = selectedCategory && selectedCategory !== 'all' 
    ? RESTAURANTS.filter(res => res.cuisines.some(c => c.toLowerCase().includes(selectedCategory.toLowerCase())))
    : RESTAURANTS;

  // Apply search filters
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filteredRestaurants = filteredRestaurants.filter(res =>
      res.name.toLowerCase().includes(query) ||
      res.cuisines.some(c => c.toLowerCase().includes(query))
    );
  }

  // Apply active filters
  if (activeFilters.size > 0) {
    filteredRestaurants = filteredRestaurants.filter(res => {
      if (activeFilters.has('Rating 4.0+') && res.rating < 4.0) return false;
      if (activeFilters.has('Fast Delivery') && parseInt(res.deliveryTime) > 30) return false;
      if (activeFilters.has('Pure Veg') && !res.menu.every(item => item.isVeg)) return false;
      if (activeFilters.has('Offers') && !res.offer) return false;
      return true;
    });
  }

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&h=1080&fit=crop&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className={cn(
            "absolute inset-0 bg-linear-to-b",
            isDarkMode ? "from-gray-900/80 via-gray-900/60 to-gray-900" : "from-white/80 via-white/60 to-gray-50"
          )} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
          >
            Discover the best <span className="gradient-text">food & drinks</span> near you
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={cn(
              "flex flex-col md:flex-row items-center p-2 rounded-2xl shadow-2xl max-w-2xl mx-auto",
              isDarkMode ? "bg-gray-800" : "bg-white"
            )}
          >
            <div className="flex items-center px-4 py-3 w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-700">
              <MapPin className="text-primary w-5 h-5 mr-2" />
              <input 
                type="text" 
                placeholder="Enter location..." 
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                className="bg-transparent border-none focus:ring-0 text-sm w-full"
              />
            </div>
            <div className="flex items-center px-4 py-3 w-full md:w-2/3">
              <Search className="text-gray-400 w-5 h-5 mr-2" />
              <input 
                type="text" 
                placeholder="Search for restaurant, cuisine or a dish" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none focus:ring-0 text-sm w-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {/* Categories */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black">What's on your mind?</h2>
            <button 
              onClick={() => onCategoryClick('all')}
              className="text-primary font-bold flex items-center hover:underline"
            >
              See all <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-8">
            {CATEGORIES.map((cat, idx) => (
              <motion.div 
                key={cat.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col items-center group cursor-pointer"
                onClick={() => onCategoryClick(cat.name)}
              >
                <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-3 card-shadow border-4 border-white dark:border-gray-800 group-hover:border-primary transition-colors bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600"
                >
                  {!failedImages.has(cat.id) ? (
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      onError={() => {
                        setFailedImages(prev => new Set([...prev, cat.id]));
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                      <span className="text-2xl">🍱</span>
                    </div>
                  )}
                </div>
                <span className="font-bold text-sm sm:text-base text-center">{cat.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Restaurants */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black">Top restaurant chains in your city</h2>
              {selectedCategory && selectedCategory !== 'all' && (
                <p className="text-sm text-gray-500 mt-2">
                  Showing restaurants for: <span className="font-bold text-primary">{selectedCategory}</span>
                  <button 
                    onClick={() => onCategoryClick('all')}
                    className="ml-3 text-primary underline hover:font-bold"
                  >
                    Clear filter
                  </button>
                </p>
              )}
            </div>
            <div className="flex space-x-2">
              {['Rating 4.0+', 'Fast Delivery', 'Pure Veg', 'Offers'].map((filter) => (
                <button 
                  key={filter}
                  onClick={() => toggleFilter(filter)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold border transition-all",
                    activeFilters.has(filter)
                      ? "bg-primary text-white border-primary"
                      : isDarkMode 
                        ? "bg-gray-800 border-gray-700 hover:border-primary" 
                        : "bg-white border-gray-200 hover:border-primary"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.map((res) => (
                <RestaurantCard 
                  key={res.id} 
                  restaurant={res} 
                  onClick={() => onRestaurantClick(res.id)}
                  isDarkMode={isDarkMode}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-lg">No restaurants found for this category.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

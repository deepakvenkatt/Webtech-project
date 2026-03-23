import React from 'react';
import { Search, MapPin, User, ShoppingCart, Menu, X, Sun, Moon, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import type { User as UserType } from '../types';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onAuthClick: () => void;
  onLogoClick: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  user: UserType | null;
  onProfileClick?: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onCartClick,
  onAuthClick,
  onLogoClick,
  isDarkMode,
  toggleDarkMode,
  user,
  onProfileClick,
  onLogout
}) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);

  return (
    <nav className={cn(
      "sticky top-0 z-50 w-full glass-effect transition-colors duration-300",
      isDarkMode ? "bg-gray-900/90 text-white border-gray-800" : "bg-white/90 text-gray-900 border-gray-100"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={onLogoClick}
          >
            <div className="w-10 h-10 bg-linear-to-br from-primary to-secondary rounded-xl flex items-center justify-center mr-2 group-hover:rotate-12 transition-transform">
              <span className="text-white font-black text-xl">Q</span>
            </div>
            <span className="text-2xl font-black tracking-tighter gradient-text hidden sm:block">
              QuickBite
            </span>
          </div>

          {/* Location & Search (Desktop) */}
          <div className="hidden md:flex items-center flex-1 max-w-xl mx-8 space-x-4">
            <div className={cn(
              "flex items-center px-3 py-2 rounded-lg border transition-all",
              isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
            )}>
              <MapPin className="w-4 h-4 text-primary mr-2" />
              <input 
                type="text" 
                placeholder="New York, NY" 
                className={cn(
                  "bg-transparent border-none focus:ring-0 text-sm w-32",
                  isDarkMode ? "text-white placeholder-gray-500" : "text-gray-900 placeholder-gray-600"
                )}
              />
            </div>
            <div className={cn(
              "flex items-center flex-1 px-4 py-2 rounded-lg border transition-all",
              isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
            )}>
              <Search className={cn(
                "w-4 h-4 mr-2",
                isDarkMode ? "text-gray-500" : "text-gray-400"
              )} />
              <input 
                type="text" 
                placeholder="Search for restaurants, cuisines..." 
                className={cn(
                  "bg-transparent border-none focus:ring-0 text-sm w-full",
                  isDarkMode ? "text-white placeholder-gray-500" : "text-gray-900 placeholder-gray-600"
                )}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 sm:space-x-6">
            <button 
              onClick={toggleDarkMode}
              className={cn(
                "p-2 rounded-full transition-colors",
                isDarkMode ? "hover:bg-gray-800" : "hover:bg-gray-100"
              )}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {user ? (
              // User Profile Dropdown
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className={cn(
                    "hidden sm:flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors",
                    isDarkMode 
                      ? "hover:bg-gray-800" 
                      : "hover:bg-gray-100"
                  )}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium truncate max-w-[100px]">
                    {user.fullName}
                  </span>
                </button>

                {/* Profile Dropdown Menu */}
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      className={cn(
                        "absolute right-0 mt-2 w-48 rounded-lg shadow-lg border overflow-hidden z-50",
                        isDarkMode 
                          ? "bg-gray-800 border-gray-700" 
                          : "bg-white border-gray-200"
                      )}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <button
                        onClick={() => {
                          onProfileClick?.();
                          setIsProfileOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-3 hover:bg-primary/10 transition-colors flex items-center space-x-2",
                          isDarkMode ? "hover:bg-gray-700" : ""
                        )}
                      >
                        <User className="w-4 h-4" />
                        <span>View Profile</span>
                      </button>
                      <div className={cn(
                        "h-px",
                        isDarkMode ? "bg-gray-700" : "bg-gray-200"
                      )} />
                      <button
                        onClick={() => {
                          onLogout?.();
                          setIsProfileOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-3 text-red-500 hover:bg-red-500/10 transition-colors flex items-center space-x-2",
                          isDarkMode ? "hover:bg-gray-700" : ""
                        )}
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              // Sign In Button
              <button 
                onClick={onAuthClick}
                className="hidden sm:flex items-center font-medium hover:text-primary transition-colors"
              >
                <User className="w-5 h-5 mr-1" />
                Sign In
              </button>
            )}

            <button 
              onClick={onCartClick}
              className="relative p-2 hover:bg-primary/10 rounded-full transition-colors group"
            >
              <ShoppingCart className="w-6 h-6 group-hover:text-primary" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(
              "md:hidden border-t overflow-hidden",
              isDarkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"
            )}
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <div className={cn(
                "flex items-center px-4 py-2 rounded-lg border",
                isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
              )}>
                <Search className={cn(
                  "w-4 h-4 mr-2",
                  isDarkMode ? "text-gray-500" : "text-gray-400"
                )} />
                <input type="text" placeholder="Search..." className={cn(
                  "bg-transparent border-none focus:ring-0 text-sm w-full",
                  isDarkMode ? "text-white placeholder-gray-500" : "text-gray-900 placeholder-gray-600"
                )} />
              </div>
              <button className={cn(
                "flex items-center w-full px-4 py-2 font-medium",
                isDarkMode ? "text-white" : "text-gray-900"
              )}>
                <MapPin className="w-5 h-5 mr-3 text-primary" />
                Set Location
              </button>
              <button className={cn(
                "flex items-center w-full px-4 py-2 font-medium",
                isDarkMode ? "text-white" : "text-gray-900"
              )} onClick={onAuthClick}>
                <User className="w-5 h-5 mr-3 text-primary" />
                Sign In
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

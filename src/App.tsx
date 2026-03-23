import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { RestaurantDetailPage } from './components/RestaurantDetailPage';
import { CartSidebar } from './components/CartSidebar';
import { AuthModal } from './components/AuthModal';
import { ConfirmationPage } from './components/ConfirmationPage';
import { ProfilePage } from './components/ProfilePage';
import { PaymentPage } from './components/PaymentPage';
import { OrderSuccessPage } from './components/OrderSuccessPage';
import { Page, CartItem, Restaurant, MenuItem, User } from './types';
import { RESTAURANTS } from './mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './lib/utils';
import { getAuthToken } from './lib/api';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [orderTotal, setOrderTotal] = useState(0);

  // Load cart and user from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('quickbite_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    
    // Check system dark mode
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }

    // Load user data if token exists
    const token = getAuthToken();
    if (token) {
      fetchUserData(token);
    } else {
      setIsLoadingUser(false);
    }
  }, []);

  // Fetch user data from /api/auth/me
  const fetchUserData = async (token: string) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.user) {
          setUser(data.user);
        }
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setIsLoadingUser(false);
    }
  };

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('quickbite_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleRestaurantClick = (id: string) => {
    setSelectedRestaurantId(id);
    setCurrentPage('detail');
    window.scrollTo(0, 0);
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    window.scrollTo(0, 400);
  };

  const handleAddToCart = (item: MenuItem) => {
    // Check if user is logged in
    if (!getAuthToken()) {
      setIsAuthOpen(true);
      return;
    }

    if (!selectedRestaurantId) return;

    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, restaurantId: selectedRestaurantId }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleCheckout = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = cartItems.length > 0 ? 40 : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + deliveryFee + tax;
    
    setOrderTotal(total);
    setIsCartOpen(false);
    setCurrentPage('payment');
    window.scrollTo(0, 0);
  };

  const handlePaymentSuccess = () => {
    setCurrentPage('order-success');
    // Clear cart after successful payment
    setTimeout(() => {
      setCartItems([]);
    }, 500);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  const handleAuthSuccess = (token: string, userData: User) => {
    localStorage.setItem('authToken', token);
    setUser(userData);
    setIsAuthOpen(false);
    setCurrentPage('home');
  };

  const selectedRestaurant = RESTAURANTS.find(r => r.id === selectedRestaurantId);

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300",
      isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
    )}>
      <Navbar 
        cartCount={cartItems.reduce((sum, i) => sum + i.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onAuthClick={() => setIsAuthOpen(true)}
        onLogoClick={() => setCurrentPage('home')}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        user={user}
        onProfileClick={() => setCurrentPage('profile')}
        onLogout={handleLogout}
      />

      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomePage 
                onRestaurantClick={handleRestaurantClick}
                onCategoryClick={handleCategoryClick}
                selectedCategory={selectedCategory}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}

          {currentPage === 'detail' && selectedRestaurant && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <RestaurantDetailPage 
                restaurant={selectedRestaurant}
                onBack={() => setCurrentPage('home')}
                onAddToCart={handleAddToCart}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}

          {currentPage === 'confirmation' && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <ConfirmationPage 
                onBackToHome={() => setCurrentPage('home')}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}

          {currentPage === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PaymentPage
                items={cartItems}
                onBack={() => {
                  setCurrentPage('home');
                  setIsCartOpen(true);
                }}
                onPaymentSuccess={handlePaymentSuccess}
                isDarkMode={isDarkMode}
                user={user}
              />
            </motion.div>
          )}

          {currentPage === 'order-success' && (
            <motion.div
              key="order-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <OrderSuccessPage
                items={cartItems}
                total={orderTotal}
                onBackHome={() => {
                  setCurrentPage('home');
                  setSelectedRestaurantId(null);
                }}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}

          {currentPage === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProfilePage
                user={user}
                onBack={() => setCurrentPage('home')}
                onLogout={handleLogout}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className={cn(
        "py-12 border-t mt-20",
        isDarkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"
      )}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-8 h-8 bg-linear-to-br from-primary to-secondary rounded-lg flex items-center justify-center mr-2">
              <span className="text-white font-black text-sm">Q</span>
            </div>
            <span className="text-xl font-black tracking-tighter gradient-text">
              QuickBite
            </span>
          </div>
          <p className="text-gray-500 text-sm mb-6">
            Delivering happiness to your doorstep, one bite at a time.
          </p>
          <div className="flex justify-center space-x-8 text-gray-400 text-sm font-bold">
            <a href="#" className="hover:text-primary transition-colors">About Us</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
          <p className="mt-8 text-gray-500 text-xs">
            © 2026 QuickBite Food Delivery. All rights reserved.
          </p>
        </div>
      </footer>

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
        isDarkMode={isDarkMode}
      />

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        isDarkMode={isDarkMode}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}

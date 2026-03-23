import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { loginUser, registerUser, setAuthToken } from '../lib/api';
import type { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onAuthSuccess?: (token: string, user: UserType) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, isDarkMode, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = React.useState(true);
  const [fullName, setFullName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Reset form when modal opens
  React.useEffect(() => {
    if (isOpen) {
      // Only reset when opening, not when closing
      setMessage(null);
      setFullName('');
      setEmail('');
      setPassword('');
      setPhone('');
      setAddress('');
      setIsLogin(true);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      let response: any;

      if (isLogin) {
        response = await loginUser(email, password);
      } else {
        if (!fullName.trim() || !phone.trim() || !address.trim()) {
          setMessage({ type: 'error', text: 'Please provide all required fields' });
          setIsLoading(false);
          return;
        }
        response = await registerUser(fullName, email, password, phone, address);
      }

      if (response.success) {
        const successMsg = isLogin ? 'Sign In Successful! 🎉' : 'Sign Up Successful! 🎉';
        setMessage({ type: 'success', text: successMsg });
        setAuthToken(response.token);
        
        // Convert response user to UserType
        const userData: UserType = {
          id: parseInt(response.user.id) || 0,
          fullName: response.user.fullName,
          email: response.user.email,
          phone: response.user.phone,
          address: response.user.address,
          createdAt: response.user.createdAt
        };

        onAuthSuccess?.(response.token, userData);
        
        // Close modal after success message is shown (increased delay to 2 seconds)
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        setMessage({ type: 'error', text: response.message });
      }
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'An error occurred' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[110] p-8 rounded-3xl shadow-2xl",
              isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
            )}
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-linear-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/20">
                <span className="text-white font-black text-3xl">Q</span>
              </div>
              <h2 className="text-3xl font-black mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-gray-500">
                {isLogin ? 'Sign in to continue your food journey' : 'Join us for the best food experience'}
              </p>
            </div>

            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "mb-6 p-4 rounded-lg flex items-center gap-2 font-bold text-lg",
                  message.type === 'success'
                    ? 'bg-green-500/30 text-green-700 dark:text-green-300 border-2 border-green-500'
                    : 'bg-red-500/20 text-red-700 dark:text-red-400 border-2 border-red-500'
                )}
              >
                {message.type === 'success' ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <AlertCircle className="w-5 h-5" />
                )}
                {message.text}
              </motion.div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={isLoading}
                    className={cn(
                      "w-full pl-12 pr-4 py-4 rounded-xl border focus:ring-2 focus:ring-primary/20 outline-none transition-all disabled:opacity-50",
                      isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
                    )}
                  />
                </div>
              )}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className={cn(
                    "w-full pl-12 pr-4 py-4 rounded-xl border focus:ring-2 focus:ring-primary/20 outline-none transition-all disabled:opacity-50",
                    isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
                  )}
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className={cn(
                    "w-full pl-12 pr-4 py-4 rounded-xl border focus:ring-2 focus:ring-primary/20 outline-none transition-all disabled:opacity-50",
                    isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
                  )}
                />
              </div>
              {!isLogin && (
                <>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={isLoading}
                      className={cn(
                        "w-full pl-12 pr-4 py-4 rounded-xl border focus:ring-2 focus:ring-primary/20 outline-none transition-all disabled:opacity-50",
                        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
                      )}
                    />
                  </div>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Delivery Address" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      disabled={isLoading}
                      className={cn(
                        "w-full pl-12 pr-4 py-4 rounded-xl border focus:ring-2 focus:ring-primary/20 outline-none transition-all disabled:opacity-50",
                        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"
                      )}
                    />
                  </div>
                </>
              )}

              <button 
                type="submit"
                disabled={isLoading}
                className={cn(
                  "w-full py-4 gradient-btn rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center group disabled:opacity-50 disabled:cursor-not-allowed",
                  isLoading && "opacity-75"
                )}
              >
                {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
                <ArrowRight className={cn("w-5 h-5 ml-2 transition-transform", !isLoading && "group-hover:translate-x-1")} />
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-500 text-sm">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button 
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setMessage(null);
                    setFullName('');
                    setEmail('');
                    setPassword('');
                    setPhone('');
                    setAddress('');
                  }}
                  disabled={isLoading}
                  className="text-primary font-bold hover:underline disabled:opacity-50"
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

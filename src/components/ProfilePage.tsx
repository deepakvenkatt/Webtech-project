import React from 'react';
import { User, LogOut, MapPin, Phone, Mail, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import type { User as UserType } from '../types';

interface ProfilePageProps {
  user: UserType | null;
  onBack: () => void;
  onLogout: () => void;
  isDarkMode: boolean;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  onBack,
  onLogout,
  isDarkMode
}) => {
  if (!user) {
    return (
      <div className={cn(
        "min-h-screen flex items-center justify-center",
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      )}>
        <div className="text-center">
          <p className="text-gray-500 mb-4">Please login to view your profile</p>
          <button
            onClick={onBack}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:opacity-90"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (date?: Date | string) => {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "min-h-screen py-8 px-4",
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      )}
    >
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 text-primary hover:underline flex items-center"
        >
          ← Back
        </button>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "rounded-xl p-8 shadow-lg",
            isDarkMode ? "bg-gray-800" : "bg-white"
          )}
        >
          {/* Profile Header */}
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{user.fullName}</h1>
                <p className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                  Member since {formatDate(user.createdAt)}
                </p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

          {/* Divider */}
          <div className={cn("h-px mb-8", isDarkMode ? "bg-gray-700" : "bg-gray-200")} />

          {/* Profile Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold mb-6">Account Information</h2>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <Mail className={cn(
                "w-5 h-5 mt-1",
                isDarkMode ? "text-gray-400" : "text-gray-600"
              )} />
              <div className="flex-1">
                <p className={cn(
                  "text-sm font-medium mb-1",
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                )}>
                  Email Address
                </p>
                <p className="text-lg font-semibold">{user.email}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4">
              <Phone className={cn(
                "w-5 h-5 mt-1",
                isDarkMode ? "text-gray-400" : "text-gray-600"
              )} />
              <div className="flex-1">
                <p className={cn(
                  "text-sm font-medium mb-1",
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                )}>
                  Phone Number
                </p>
                <p className="text-lg font-semibold">{user.phone || 'Not provided'}</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-4">
              <MapPin className={cn(
                "w-5 h-5 mt-1",
                isDarkMode ? "text-gray-400" : "text-gray-600"
              )} />
              <div className="flex-1">
                <p className={cn(
                  "text-sm font-medium mb-1",
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                )}>
                  Delivery Address
                </p>
                <p className="text-lg font-semibold">{user.address || 'Not provided'}</p>
              </div>
            </div>

            {/* Member Since */}
            <div className="flex items-start space-x-4">
              <Calendar className={cn(
                "w-5 h-5 mt-1",
                isDarkMode ? "text-gray-400" : "text-gray-600"
              )} />
              <div className="flex-1">
                <p className={cn(
                  "text-sm font-medium mb-1",
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                )}>
                  Member Since
                </p>
                <p className="text-lg font-semibold">{formatDate(user.createdAt)}</p>
              </div>
            </div>
          </div>

          {/* Edit and Logout Buttons */}
          <div className="flex space-x-4 mt-10">
            <button
              className={cn(
                "flex-1 py-3 px-6 rounded-lg font-semibold transition-all",
                isDarkMode 
                  ? "bg-gray-700 hover:bg-gray-600" 
                  : "bg-gray-100 hover:bg-gray-200"
              )}
            >
              Edit Profile
            </button>
            <button
              onClick={onLogout}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-semibold transition-all"
            >
              Logout
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

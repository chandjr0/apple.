"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Bell,
  HelpCircle,
  Search,
  Plus,
  User,
  Settings,
  Mail,
  Phone,
  MapPin,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import NotificationPanel from "@/components/ui/NotificationPanel";
import HelpModal from "@/components/ui/HelpModal";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const [notificationCount] = useState(9);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const notifRef = useRef(null);
  const helpRef = useRef(null);
  const userMenuRef = useRef(null);

  // Close notifications panel on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationsOpen &&
        notifRef.current &&
        !notifRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }
    }
    if (notificationsOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notificationsOpen]);

  // Close help modal on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        helpModalOpen &&
        helpRef.current &&
        !helpRef.current.contains(event.target)
      ) {
        setHelpModalOpen(false);
      }
    }
    if (helpModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [helpModalOpen]);

  // Close user menu on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        userMenuOpen &&
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setUserMenuOpen(false);
      }
    }
    if (userMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [userMenuOpen]);

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-6 py-4 hidden lg:block">
        <div className="flex items-center justify-between">
          {/* Left side - Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">AS</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">
                AppleDot Studio
              </span>
            </div>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                }}
              >
                <Bell className="w-5 h-5" />
              </button>

              <NotificationPanel
                isOpen={notificationsOpen}
                onClose={() => setNotificationsOpen(false)}
              />
            </div>

            {/* Help */}
            <button
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setHelpModalOpen(true)}
            >
              <HelpCircle className="w-5 h-5" />
            </button>

            {/* User Profile */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    {user?.firstName?.charAt(0) || "U"}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {user?.firstName || "User"}
                </span>
              </button>

              {/* User Menu Dropdown */}
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50 w-48"
                  >
                    <div className="p-3 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">
                        {user?.getFullName?.() ||
                          `${user?.firstName} ${user?.lastName}`}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">
                        {user?.role || "User"}
                      </p>
                    </div>
                    <div className="p-1">
                      <button
                        onClick={logout}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Help Modal */}
      <HelpModal
        isOpen={helpModalOpen}
        onClose={() => setHelpModalOpen(false)}
        ref={helpRef}
      />
    </>
  );
}

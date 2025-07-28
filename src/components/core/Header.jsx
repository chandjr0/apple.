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
} from "lucide-react";
import { cn } from "@/lib/utils";
import NotificationPanel from "@/components/ui/NotificationPanel";
import HelpModal from "@/components/ui/HelpModal";

export default function Header() {
  const [notificationCount] = useState(9);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);

  const notifRef = useRef(null);
  const helpRef = useRef(null);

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
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">A</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                Appledot Studio
              </span>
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

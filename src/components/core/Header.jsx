"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Bell,
  HelpCircle,
  Globe,
  ChevronDown,
  Search,
  Plus,
  User,
  Settings,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { languageOptions } from "@/constants/constants";
import { cn } from "@/lib/utils";
import NotificationPanel from "@/components/ui/NotificationPanel";
import MessagesPanel from "@/components/ui/MessagesPanel";
import HelpModal from "@/components/ui/HelpModal";

export default function Header() {
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("English");
  const [notificationCount] = useState(9);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">AS</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">AppleDot Studio</span>
            </div>
            <span className="text-gray-500">Partner Center</span>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
              >
                <Globe className="w-4 h-4" />
                <span>Language</span>
                <ChevronDown className={cn(
                  "w-4 h-4 transition-transform",
                  languageDropdownOpen && "rotate-180"
                )} />
              </button>

              <AnimatePresence>
                {languageDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50 min-w-[160px]"
                  >
                    <div className="py-1">
                      {languageOptions.map((language) => (
                        <button
                          key={language.code}
                          className={cn(
                            "flex items-center gap-3 px-4 py-2 w-full text-left hover:bg-gray-50 transition-colors",
                            currentLanguage === language.name
                              ? "bg-blue-50 text-blue-700"
                              : "text-gray-700"
                          )}
                          onClick={() => {
                            setCurrentLanguage(language.name);
                            setLanguageDropdownOpen(false);
                          }}
                        >
                          <span className="text-lg">{language.flag}</span>
                          <span className="font-medium">{language.name}</span>
                          {currentLanguage === language.name && (
                            <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Messages */}
            <div className="relative">
              <button 
                className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={() => {
                  setMessagesOpen(!messagesOpen);
                  setNotificationsOpen(false);
                }}
              >
                <MessageSquare className="w-5 h-5" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {notificationCount > 9 ? "9+" : notificationCount}
                  </span>
                )}
              </button>
              
              <MessagesPanel 
                isOpen={messagesOpen} 
                onClose={() => setMessagesOpen(false)} 
              />
            </div>

            {/* Notifications */}
            <div className="relative">
              <button 
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setMessagesOpen(false);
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
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setHelpModalOpen(true)}
            >
              <HelpCircle className="w-5 h-5" />
            </button>

            {/* User Profile */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">A</span>
              </div>
              <span className="text-sm font-medium text-gray-900">Appledot Studio</span>
            </div>
          </div>
        </div>
      </header>

      {/* Help Modal */}
      <HelpModal 
        isOpen={helpModalOpen} 
        onClose={() => setHelpModalOpen(false)} 
      />
    </>
  );
} 
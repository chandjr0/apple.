"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  BookOpen,
  MessageCircle,
  Phone,
  Mail,
  Search,
  ChevronRight,
  ExternalLink,
  FileText,
  Video,
  Users,
  Settings,
} from "lucide-react";

const helpCategories = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: BookOpen,
    description: "Learn the basics of using Appledot Studio Partner Center.",
    articles: [
      "Welcome to Appledot Studio Partner Center",
      "Setting up your first campaign",
      "Understanding the dashboard",
      "Inviting your first creator",
    ],
  },
  {
    id: "campaigns",
    title: "Campaign Management",
    icon: Settings,
    description: "Create and manage your affiliate campaigns effectively.",
    articles: [
      "Creating a new campaign",
      "Setting commission rates for creators",
      "Campaign approval process",
      "Tracking campaign performance",
    ],
  },
  {
    id: "creators",
    title: "Creator Management",
    icon: Users,
    description: "Find, invite, and manage creators for your campaigns.",
    articles: [
      "Finding the right creators",
      "Sending creator invitations",
      "Managing partnerships",
      "Creator analytics and insights",
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Reports",
    icon: FileText,
    description: "Understand your performance data and generate reports.",
    articles: [
      "Understanding analytics dashboard",
      "Revenue tracking",
      "Creator performance metrics",
      "Exporting reports",
    ],
  },
];

const quickActions = [
  {
    title: "Contact Support",
    description: "Get help from our support team",
    icon: MessageCircle,
    action: "contact",
  },
  {
    title: "Video Tutorials",
    description: "Watch step-by-step guides",
    icon: Video,
    action: "tutorials",
  },
  {
    title: "API Documentation",
    description: "Technical documentation for developers",
    icon: FileText,
    action: "api",
  },
  {
    title: "Community Forum",
    description: "Connect with other partners",
    icon: Users,
    action: "community",
  },
];

export default function HelpModal({ isOpen, onClose }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Handle Escape key to close modal
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleQuickAction = (action) => {
    switch (action) {
      case "contact":
        // In a real app, this would open a contact form
        break;
      case "tutorials":
        // In a real app, this would open video tutorials
        break;
      case "api":
        // In a real app, this would open API docs
        break;
      case "community":
        // In a real app, this would open community forum
        break;
    }
  };

  const handleClose = () => {
    setSelectedCategory(null);
    setSearchQuery("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 overflow-y-auto"
      >
        <div className="flex min-h-full items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-4xl bg-white rounded-lg shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <HelpCircle className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Help & Support
                </h2>
              </div>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                aria-label="Close modal"
              >
                <span className="sr-only">Close</span>
                <span className="text-2xl">&times;</span>
              </button>
            </div>

            {/* Search */}
            <div className="p-6 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search help articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {!selectedCategory ? (
                <div className="space-y-6">
                  {/* Quick Actions */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Quick Actions
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {quickActions.map((action) => (
                        <button
                          key={action.action}
                          onClick={() => handleQuickAction(action.action)}
                          className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                        >
                          <div className="flex items-center space-x-3">
                            <action.icon className="w-5 h-5 text-blue-600" />
                            <div>
                              <p className="font-medium text-gray-900">
                                {action.title}
                              </p>
                              <p className="text-sm text-gray-600">
                                {action.description}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Help Categories */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Help Categories
                    </h3>
                    <div className="space-y-3">
                      {helpCategories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category)}
                          className="w-full p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <category.icon className="w-5 h-5 text-blue-600" />
                              <div>
                                <p className="font-medium text-gray-900">
                                  {category.title}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {category.description}
                                </p>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-3">
                      Need More Help?
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">
                          support@appledotstudio.com
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">
                          +1 (555) 123-4567
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MessageCircle className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">
                          Live Chat Available
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  {/* Back Button */}
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-4"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                    <span>Back to Help Center</span>
                  </button>

                  {/* Category Content */}
                  <div className="mb-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <selectedCategory.icon className="w-6 h-6 text-blue-600" />
                      <h3 className="text-xl font-semibold text-gray-900">
                        {selectedCategory.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-6">
                      {selectedCategory.description}
                    </p>
                  </div>

                  {/* Articles */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">
                      Popular Articles
                    </h4>
                    {selectedCategory.articles.map((article, index) => (
                      <button
                        key={index}
                        className="w-full p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left flex items-center justify-between"
                      >
                        <span className="text-gray-900">{article}</span>
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

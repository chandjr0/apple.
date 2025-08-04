"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, X, Clock, User, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const messages = [
  {
    id: 1,
    sender: "Sarah Chen",
    avatar: "SC",
    message:
      "Hi! I've reviewed the new campaign requirements. Everything looks good to proceed.",
    time: "2 minutes ago",
    unread: true,
    type: "received",
  },
  {
    id: 2,
    sender: "Mike Rodriguez",
    avatar: "MR",
    message:
      "Can you please update the commission rates for the electronics category?",
    time: "1 hour ago",
    unread: true,
    type: "received",
  },
  {
    id: 3,
    sender: "You",
    avatar: "AS",
    message: "Sure, I'll update the rates by end of day.",
    time: "45 minutes ago",
    unread: false,
    type: "sent",
  },
  {
    id: 4,
    sender: "Creator Support",
    avatar: "CS",
    message:
      "Your creator verification request has been approved. Welcome to the platform!",
    time: "3 hours ago",
    unread: false,
    type: "received",
  },
  {
    id: 5,
    sender: "You",
    avatar: "AS",
    message: "Thank you! Looking forward to working with the team.",
    time: "2 hours ago",
    unread: false,
    type: "sent",
  },
];

export default function MessagesPanel({ isOpen, onClose }) {
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState("");
  const unreadCount = messages.filter((m) => m.unread).length;

  const handleReply = () => {
    if (replyText.trim()) {
      // In a real app, this would send the message
      setReplyText("");
      setSelectedMessage(null);
    }
  };

  const markAsRead = (messageId) => {
    const message = messages.find((m) => m.id === messageId);
    if (message) {
      message.unread = false;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50 w-96"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Messages</h3>
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <span className="text-sm text-gray-500">
                  {unreadCount} unread
                </span>
              )}
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages List */}
          <div className="max-h-96 overflow-y-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer",
                  message.unread && "bg-blue-50"
                )}
                onClick={() => {
                  setSelectedMessage(message);
                  markAsRead(message.id);
                }}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium",
                      message.type === "sent"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-700"
                    )}
                  >
                    {message.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900">
                        {message.sender}
                      </p>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          {message.time}
                        </span>
                        {message.unread && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {message.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Reply Section */}
          {selectedMessage && (
            <div className="border-t border-gray-200 p-4">
              <div className="mb-3">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-medium text-gray-900">
                    Replying to {selectedMessage.sender}
                  </span>
                  <button
                    onClick={() => setSelectedMessage(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your reply..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  onKeyPress={(e) => e.key === "Enter" && handleReply()}
                />
                <button
                  onClick={handleReply}
                  disabled={!replyText.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <button className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium">
              View all messages
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

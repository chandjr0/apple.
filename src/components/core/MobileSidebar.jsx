"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight, Share2, X } from "lucide-react";
import { useNavigation } from "@/context/NavigationContext";
import { cn } from "@/lib/utils";

export default function MobileSidebar({ isOpen, onClose }) {
  const { currentSection, currentSubSection, navigateTo, navigationItems } =
    useNavigation();
  const [expandedSections, setExpandedSections] = useState([]);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest(".mobile-sidebar")) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const isSectionExpanded = (sectionId) => expandedSections.includes(sectionId);

  const handleNavigation = (sectionId, subSectionId = null) => {
    navigateTo(sectionId, subSectionId);
    onClose(); // Close sidebar after navigation
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="mobile-sidebar fixed left-0 top-0 h-full w-80 bg-black shadow-xl z-50 lg:hidden overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
              <div className="flex items-center justify-center flex-1">
                <img
                  src="/apple. logo.png"
                  alt="AppleDot Logo"
                  className="h-8 w-auto"
                />
              </div>
              <button
                onClick={onClose}
                className="p-2 text-white hover:text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="p-4 space-y-2">
              {navigationItems.map((item) => {
                const isActive = currentSection === item.id;
                const hasSubItems = item.subItems && item.subItems.length > 0;
                const isExpanded = isSectionExpanded(item.id);
                const IconComponent = item.icon;

                return (
                  <div key={item.id}>
                    <button
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-3 text-sm rounded-lg transition-colors",
                        isActive && !hasSubItems
                          ? "bg-gray-800 text-white"
                          : "text-white hover:bg-gray-800"
                      )}
                      onClick={() => {
                        if (hasSubItems) {
                          toggleSection(item.id);
                        } else {
                          handleNavigation(item.id);
                        }
                      }}
                    >
                      <div className="flex items-center space-x-3">
                        <IconComponent className="w-5 h-5" />
                        <span>{item.label}</span>
                      </div>
                      {hasSubItems && (
                        <motion.div
                          animate={{ rotate: isExpanded ? 90 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </motion.div>
                      )}
                    </button>

                    {/* Sub Items */}
                    {hasSubItems && (
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="ml-6 mt-2 space-y-1"
                          >
                            {item.subItems.map((subItem) => {
                              const isSubActive =
                                currentSubSection === subItem.id;
                              const hasNestedSubItems =
                                subItem.subItems && subItem.subItems.length > 0;
                              const isNestedExpanded = isSectionExpanded(
                                subItem.id
                              );

                              return (
                                <div key={subItem.id}>
                                  <motion.button
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: 0.05 }}
                                    className={cn(
                                      "w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors",
                                      isSubActive && !hasNestedSubItems
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:bg-gray-700"
                                    )}
                                    onClick={() => {
                                      if (hasNestedSubItems) {
                                        toggleSection(subItem.id);
                                      } else {
                                        handleNavigation(item.id, subItem.id);
                                      }
                                    }}
                                  >
                                    <span>{subItem.label}</span>
                                    {hasNestedSubItems && (
                                      <motion.div
                                        animate={{
                                          rotate: isNestedExpanded ? 90 : 0,
                                        }}
                                        transition={{ duration: 0.2 }}
                                      >
                                        <ChevronRight className="w-4 h-4" />
                                      </motion.div>
                                    )}
                                  </motion.button>

                                  {/* Nested Sub Items */}
                                  {hasNestedSubItems && (
                                    <AnimatePresence>
                                      {isNestedExpanded && (
                                        <motion.div
                                          initial={{ opacity: 0, height: 0 }}
                                          animate={{
                                            opacity: 1,
                                            height: "auto",
                                          }}
                                          exit={{ opacity: 0, height: 0 }}
                                          transition={{ duration: 0.2 }}
                                          className="ml-6 mt-1 space-y-1"
                                        >
                                          {subItem.subItems.map(
                                            (nestedSubItem) => {
                                              const isNestedSubActive =
                                                currentSubSection ===
                                                nestedSubItem.id;

                                              return (
                                                <motion.button
                                                  key={nestedSubItem.id}
                                                  initial={{
                                                    opacity: 0,
                                                    x: -6,
                                                  }}
                                                  animate={{ opacity: 1, x: 0 }}
                                                  transition={{
                                                    duration: 0.3,
                                                    delay: 0.1,
                                                  }}
                                                  className={cn(
                                                    "w-full flex items-center px-3 py-2 text-sm rounded-lg transition-colors",
                                                    isNestedSubActive
                                                      ? "bg-gray-600 text-white"
                                                      : "text-gray-400 hover:bg-gray-600"
                                                  )}
                                                  onClick={() =>
                                                    handleNavigation(
                                                      item.id,
                                                      nestedSubItem.id
                                                    )
                                                  }
                                                >
                                                  {nestedSubItem.label}
                                                </motion.button>
                                              );
                                            }
                                          )}
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  )}
                                </div>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800 bg-black">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black text-sm font-bold">A</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    Appledot Studio
                  </p>
                  <p className="text-xs text-gray-300">Admin</p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight, Share2 } from "lucide-react";
import { useNavigation } from "@/context/NavigationContext";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const { currentSection, currentSubSection, navigateTo, navigationItems } =
    useNavigation();
  const [expandedSections, setExpandedSections] = useState([
    "creators",
    "campaigns",
    "analytics",
  ]);
  const [isHovered, setIsHovered] = useState(false);
  const [showContent, setShowContent] = useState(false);

  // Delay showing content
  useEffect(() => {
    let timeout;
    if (isHovered) {
      timeout = setTimeout(() => setShowContent(true), 400);
    } else {
      setShowContent(false);
    }
    return () => clearTimeout(timeout);
  }, [isHovered]);

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const isSectionExpanded = (sectionId) => expandedSections.includes(sectionId);

  return (
    <motion.div
      initial={false}
      animate={{ width: isHovered ? 256 : 64 }}
      transition={{ type: "spring", stiffness: 60, damping: 14 }}
      className="bg-black border-r border-gray-800 flex flex-col h-screen overflow-hidden overflow-y-auto scrollbar-hide hidden lg:flex sidebar-full-height"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Header Block */}
      <div className="px-4 py-[18px] border-b border-gray-800">
        <div className="flex items-center justify-center cursor-pointer">
          <div className="flex items-center justify-center">
            {showContent ? (
              <motion.div
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center space-x-3"
              >
                <img
                  src="/apple. logo.png"
                  alt="AppleDot Logo"
                  className="h-8 w-auto"
                />
              </motion.div>
            ) : (
              <img
                src="/collapsed logo.png"
                alt="AppleDot Collapsed Logo"
                className="h-8 w-auto"
              />
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {navigationItems.map((item) => {
          const isActive = currentSection === item.id;
          const hasSubItems = item.subItems && item.subItems.length > 0;
          const isExpanded = isSectionExpanded(item.id);
          const IconComponent = item.icon;

          return (
            <div key={item.id}>
              <button
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors",
                  isActive && !hasSubItems
                    ? "bg-gray-800 text-white"
                    : "text-white hover:bg-gray-800"
                )}
                onClick={() => {
                  if (hasSubItems) {
                    toggleSection(item.id);
                  } else {
                    navigateTo(item.id);
                  }
                }}
                title={!showContent ? item.label : undefined}
              >
                <div className="flex items-center space-x-3">
                  <IconComponent className="w-5 h-5" />
                  {showContent && (
                    <motion.span
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </div>
                {hasSubItems && showContent && (
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.div>
                )}
              </button>

              {/* Sub Items */}
              {hasSubItems && showContent && (
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="ml-6 mt-1 space-y-1"
                    >
                      {item.subItems.map((subItem) => {
                        const isSubActive = currentSubSection === subItem.id;
                        const hasNestedSubItems =
                          subItem.subItems && subItem.subItems.length > 0;
                        const isNestedExpanded = isSectionExpanded(subItem.id);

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
                                  navigateTo(item.id, subItem.id);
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
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="ml-6 mt-1 space-y-1"
                                  >
                                    {subItem.subItems.map((nestedSubItem) => {
                                      const isNestedSubActive =
                                        currentSubSection === nestedSubItem.id;

                                      return (
                                        <motion.button
                                          key={nestedSubItem.id}
                                          initial={{ opacity: 0, x: -6 }}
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
                                            navigateTo(
                                              item.id,
                                              nestedSubItem.id
                                            )
                                          }
                                        >
                                          {nestedSubItem.label}
                                        </motion.button>
                                      );
                                    })}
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
    </motion.div>
  );
}

<style jsx global>{`
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  /* Ensure sidebar takes full viewport height */
  .sidebar-full-height {
    min-height: 100vh;
    height: 100vh;
  }
`}</style>;

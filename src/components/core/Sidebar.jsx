"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useNavigation } from "@/context/NavigationContext";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const { currentSection, currentSubSection, navigateTo, navigationItems } = useNavigation();
  const [expandedSections, setExpandedSections] = useState(["creators", "campaigns", "analytics"]);
  const [isHovered, setIsHovered] = useState(false);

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
      className="bg-gray-50 border-r border-gray-200 flex flex-col h-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ width: isHovered ? 256 : 64 }} // Optional: keep synced for layout
    >
      {/* Multi-Channel Network Header */}
      <div className="p-4 border-b border-gray-200">
        {isHovered && (
          <div className="flex items-center justify-between cursor-pointer">
            <span className="text-sm font-medium text-gray-700">Multi-Channel Network</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        )}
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
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-700 hover:bg-gray-100"
                )}
                onClick={() => {
                  if (hasSubItems) {
                    toggleSection(item.id);
                  } else {
                    navigateTo(item.id);
                  }
                }}
                title={!isHovered ? item.label : undefined}
              >
                <div className="flex items-center space-x-3">
                  <IconComponent className="w-5 h-5" />
                  {isHovered && <span>{item.label}</span>}
                </div>
                {hasSubItems && isHovered && (
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.div>
                )}
              </button>

              {hasSubItems && isHovered && (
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

                        return (
                          <button
                            key={subItem.id}
                            className={cn(
                              "w-full flex items-center px-3 py-2 text-sm rounded-lg transition-colors",
                              isSubActive
                                ? "bg-blue-100 text-blue-700"
                                : "text-gray-600 hover:bg-gray-100"
                            )}
                            onClick={() => navigateTo(item.id, subItem.id)}
                          >
                            {subItem.label}
                          </button>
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

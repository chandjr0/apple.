"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { navigationItems } from "@/constants/constants";

const NavigationContext = createContext();

export function NavigationProvider({ children }) {
  const [currentSection, setCurrentSection] = useState("home");
  const [currentSubSection, setCurrentSubSection] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  // Sync with URL pathname
  useEffect(() => {
    const currentItem = navigationItems.find(item => 
      item.href === pathname || 
      (item.subItems && item.subItems.some(sub => sub.href === pathname))
    );

    if (currentItem) {
      setCurrentSection(currentItem.id);
      if (currentItem.subItems) {
        const subItem = currentItem.subItems.find(sub => sub.href === pathname);
        setCurrentSubSection(subItem ? subItem.id : null);
      } else {
        setCurrentSubSection(null);
      }
    }
  }, [pathname]);

  const navigateTo = (sectionId, subSectionId = null) => {
    setCurrentSection(sectionId);
    setCurrentSubSection(subSectionId);

    const section = navigationItems.find(item => item.id === sectionId);
    if (section) {
      if (subSectionId && section.subItems) {
        const subSection = section.subItems.find(sub => sub.id === subSectionId);
        if (subSection) {
          router.push(subSection.href);
          return;
        }
      }
      router.push(section.href);
    }
  };

  const value = {
    currentSection,
    currentSubSection,
    setCurrentSection: navigateTo,
    navigateTo,
    navigationItems,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
} 
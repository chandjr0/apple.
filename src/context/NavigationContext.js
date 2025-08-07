"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { navigationItems } from "@/constants/constants";
import { useAuth } from "./AuthContext";

const NavigationContext = createContext();

export function NavigationProvider({ children }) {
  const [currentSection, setCurrentSection] = useState("home");
  const [currentSubSection, setCurrentSubSection] = useState(null);
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAuth();

  // Sync with URL pathname
  useEffect(() => {
    const currentItem = navigationItems.find(item =>
      item.href === pathname ||
      (item.subItems && item.subItems.some(sub =>
        sub.href === pathname ||
        (sub.subItems && sub.subItems.some(nestedSub => nestedSub.href === pathname))
      ))
    );

    if (currentItem) {
      setCurrentSection(currentItem.id);
      if (currentItem.subItems) {
        // Check for direct subItems
        const subItem = currentItem.subItems.find(sub => sub.href === pathname);
        if (subItem) {
          setCurrentSubSection(subItem.id);
        } else {
          // Check for nested subItems
          const nestedSubItem = currentItem.subItems.find(sub =>
            sub.subItems && sub.subItems.some(nestedSub => nestedSub.href === pathname)
          );
          if (nestedSubItem) {
            const actualNestedSub = nestedSubItem.subItems.find(nestedSub => nestedSub.href === pathname);
            setCurrentSubSection(actualNestedSub ? actualNestedSub.id : null);
          } else {
            setCurrentSubSection(null);
          }
        }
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
        // First check for direct subItems
        const subSection = section.subItems.find(sub => sub.id === subSectionId);
        if (subSection) {
          router.push(subSection.href);
          return;
        }

        // If not found in direct subItems, check nested subItems
        for (const subItem of section.subItems) {
          if (subItem.subItems) {
            const nestedSubSection = subItem.subItems.find(nestedSub => nestedSub.id === subSectionId);
            if (nestedSubSection) {
              router.push(nestedSubSection.href);
              return;
            }
          }
        }
      }
      router.push(section.href);
    }
  };

  // Filter navigation items based on user role
  const getFilteredNavigationItems = () => {
    if (!user) return navigationItems;

    return navigationItems.map(item => {
      // If user is not owner, filter out admin panel items
      if (item.id === 'admin' && user.role !== 'owner') {
        return {
          ...item,
          subItems: item.subItems?.filter(subItem => {
            // Only show admin panel items to owners
            return false;
          }) || []
        };
      }
      return item;
    }).filter(item => {
      // Remove admin panel entirely for non-owners
      if (item.id === 'admin' && user.role !== 'owner') {
        return false;
      }
      return true;
    });
  };

  const value = {
    currentSection,
    currentSubSection,
    setCurrentSection: navigateTo,
    navigateTo,
    navigationItems: getFilteredNavigationItems(),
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
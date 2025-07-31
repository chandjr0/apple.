"use client";
import { useState, useEffect } from "react";
import { NavigationProvider } from "@/context/NavigationContext";
import Sidebar from "@/components/core/Sidebar";
import Header from "@/components/core/Header";
import MobileTopbar from "@/components/core/MobileTopbar";
import MobileSidebar from "@/components/core/MobileSidebar";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function LayoutContent({ children }) {
  const pathname = usePathname();
  const { user, loading, isAuthenticated } = useAuth();
  const isAuthPage = pathname === "/signin";
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Redirect to signin if not authenticated and not on auth page
  useEffect(() => {
    if (!loading && !isAuthenticated() && !isAuthPage) {
      window.location.href = "/signin";
    }
  }, [loading, user, isAuthPage]);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Show auth pages without layout
  if (isAuthPage) {
    return <>{children}</>;
  }

  // Show loading if not authenticated
  if (!isAuthenticated()) {
    return null;
  }

  const handleMobileMenuToggle = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const handleMobileSidebarClose = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        {/* Desktop Header */}
        <Header />

        {/* Mobile Topbar */}
        <MobileTopbar
          onMenuToggle={handleMobileMenuToggle}
          isSidebarOpen={isMobileSidebarOpen}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-white">{children}</main>
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={isMobileSidebarOpen}
        onClose={handleMobileSidebarClose}
      />
    </div>
  );
}

export default function ClientLayout({ children }) {
  return (
    <NavigationProvider>
      <LayoutContent>{children}</LayoutContent>
    </NavigationProvider>
  );
}

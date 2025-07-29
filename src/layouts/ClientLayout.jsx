"use client";
import { useState } from "react";
import { NavigationProvider } from "@/context/NavigationContext";
import Sidebar from "@/components/core/Sidebar";
import Header from "@/components/core/Header";
import MobileTopbar from "@/components/core/MobileTopbar";
import MobileSidebar from "@/components/core/MobileSidebar";
import { usePathname } from "next/navigation";

function LayoutContent({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/signin" || pathname === "/signup";
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  if (isAuthPage) {
    return <>{children}</>;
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

"use client";
import { NavigationProvider } from "@/context/NavigationContext";
import Sidebar from "@/components/core/Sidebar";
import Header from "@/components/core/Header";
import { usePathname } from "next/navigation";

function LayoutContent({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/signin" || pathname === "/signup";

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-white">
          {children}
        </main>
      </div>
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
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/layouts/ClientLayout";
import { AuthProvider } from "@/context/AuthContext";
import { MessageProvider } from "@/context/MessageContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AppleDot Studio - Partner Center",
  description:
    "Appledot Studio Partner Center for managing creators, sellers, campaigns, analytics, and automation.",
  keywords:
    "Appledot Studio, Affiliate, Partner Center, Creator Management, Seller Management, Campaign Automation, Analytics, Reporting, Commission, Video Tracker, Admin Panel",
  authors: [{ name: "AppleDot Studio" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <MessageProvider>
          <AuthProvider>
            <ClientLayout>{children}</ClientLayout>
          </AuthProvider>
        </MessageProvider>
      </body>
    </html>
  );
}

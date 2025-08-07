import { Inter } from "next/font/google";
import "./globals.css";
import "antd/dist/reset.css";
import ClientLayout from "@/layouts/ClientLayout";
import { AuthProvider } from "@/context/AuthContext";
import { MessageProvider } from "@/context/MessageContext";
import { ToastProvider } from "@/components/common/Toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AppleDot Affiliate Hub",
  description: "Comprehensive affiliate campaign management platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="AppleDot Affiliate Hub - Comprehensive affiliate campaign management platform"
        />
        <link rel="icon" href="/favicon.ico" />
        <title>AppleDot Affiliate Hub</title>
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <MessageProvider>
          <AuthProvider>
            <ToastProvider>
              <ClientLayout>{children}</ClientLayout>
            </ToastProvider>
          </AuthProvider>
        </MessageProvider>
      </body>
    </html>
  );
}

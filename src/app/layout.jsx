import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/core/ClientLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AppleDot Studio - Partner Center",
  description: "AppleDot Studio Affiliate Hub - TikTok MCN & TAP Partner Center for managing creators, campaigns, and analytics",
  keywords: "AppleDot Studio, TikTok, MCN, TAP, Affiliate, Partner Center, Creator Management",
  authors: [{ name: "AppleDot Studio" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}

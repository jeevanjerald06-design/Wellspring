import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { StudyProvider } from "@/context/StudyContext";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: {
    default: "Wellspring — Discover the Living Word",
    template: "%s | Wellspring",
  },
  description:
    "Wellspring — Discover the Living Word. A reverent Scripture study platform featuring the World English Bible (WEB) and Tamil Bible across all 66 canonical books.",
  applicationName: "Wellspring",
  appleWebApp: {
    capable: true,
    title: "Wellspring",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a1128",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#faf7f0] text-[#0a1128] antialiased selection:bg-[#d4af37]/30 selection:text-[#0a1128]">
        <LanguageProvider>
          <StudyProvider>
            <Navbar />
            <main className="flex-1 w-full">{children}</main>
            <Footer />
          </StudyProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

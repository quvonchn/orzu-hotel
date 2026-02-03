import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import CursorGlow from "@/components/Effects/CursorGlow";
import ScrollProgress from "@/components/Effects/ScrollProgress";
import FloatingButtons from "@/components/FloatingButtons/FloatingButtons";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Orzu Hotel - Toshkentdagi Hashamatli Mehmonxona",
  description: "Toshkent markazida joylashgan premium 5 yulduzli mehmonxona. 38+ xona, restoran, konferens-zal, aeroport transferi va 24/7 xizmat.",
  keywords: "mehmonxona, hotel, Toshkent, bron qilish, xonalar, luxury, premium, Uzbekistan",
  openGraph: {
    title: "Orzu Hotel - Toshkentdagi Hashamatli Mehmonxona",
    description: "Premium 5 yulduzli mehmonxona. 38+ xona, restoran, konferens-zal va 24/7 xizmat.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <LanguageProvider>
          <CursorGlow />
          <ScrollProgress />
          {children}
          <FloatingButtons />
        </LanguageProvider>
      </body>
    </html>
  );
}

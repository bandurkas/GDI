import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingBar } from "@/components/ui/LoadingBar";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Display serif for the consulting pages (headlines only). Variable font, latin subset.
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://gdiconsult.online"),
  title: "GDI — independent AI & IT advice",
  description: "Before you build, buy or automate — get a second opinion. Independent AI & IT advice from PT Global Digital Informasi, Jakarta.",
  keywords: ["second opinion", "IT consultant Jakarta", "AI consultant Indonesia", "konsultan IT", "konsultan AI", "GDI"],
  authors: [{ name: "PT Global Digital Informasi" }],
  openGraph: {
    title: "GDI — independent AI & IT advice",
    description: "Before you build, buy or automate — get a second opinion.",
    url: "https://gdiconsult.online",
    siteName: "GDI",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GDI — independent AI & IT advice",
    description: "Before you build, buy or automate — get a second opinion.",
  },
};

import { CartProvider } from "@/context/CartContext";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const lang = (cookieStore.get("lang")?.value as "en" | "id") || "en";

  return (
    <html lang={lang} className={`scroll-smooth ${inter.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-slate-50 text-slate-900 antialiased`}>
        <Providers>
          <LanguageProvider initialLanguage={lang}>
            <CartProvider>
              <Suspense fallback={null}>
                <LoadingBar />
              </Suspense>
              <Navbar />
              <main className="min-h-[70vh]">
                {children}
              </main>
              <Footer />
            </CartProvider>
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}

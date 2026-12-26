import "./globals.css";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ThemeProvider } from "./provider/theme-provider";
import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";
import { AuthProvider } from "./_context/AuthContext";
import { CartProvider } from "./_context/CartContext";
import { ToastProvider } from "./_context/ToastContext";
import { RouteProvider } from "./_context/RouteContext";
import { SettingsProvider } from "./_context/SettingsContext";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  metadataBase: new URL("https://ddtec.in"),
  title: {
    default: "BOPP Tape & Stretch Film Supplier in Mulund, Mumbai | D D Tec",
    template: "%s | D D Tec",
  },
  description:
    "D D Tec supplies BOPP tape (2\" & 3\", 60-300 metres), stretch film (4\"-18\", 23 & 52 micron) and customized printed BOPP tape (MOQ just 1 box) from Mulund, Mumbai, with delivery all over India. Enquire on WhatsApp: +91 77770 99930.",
  keywords: [
    "BOPP tape supplier Mumbai",
    "BOPP tape Mulund",
    "stretch film supplier Mumbai",
    "customized printed BOPP tape",
    "printed tape MOQ 1 box",
    "packaging material supplier Mumbai",
    "BOPP tape wholesale",
    "stretch film wholesale India",
  ],
  authors: [{ name: "D D Tec" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ddtec.in",
    siteName: "D D Tec",
    title: "BOPP Tape & Stretch Film Supplier in Mulund, Mumbai | D D Tec",
    description:
      "BOPP tape, stretch film and customized printed BOPP tape (MOQ just 1 box) from Mulund, Mumbai. Delivery all over India.",
    images: [
      {
        url: "https://images.pexels.com/photos/10834810/pexels-photo-10834810.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "D D Tec packaging material warehouse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BOPP Tape & Stretch Film Supplier in Mulund, Mumbai | D D Tec",
    description:
      "BOPP tape, stretch film and customized printed BOPP tape (MOQ just 1 box) from Mulund, Mumbai. Delivery all over India.",
    images: [
      "https://images.pexels.com/photos/10834810/pexels-photo-10834810.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || process.env.GA_ID;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} min-h-screen flex flex-col font-poppins`} suppressHydrationWarning>
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              <SettingsProvider>
                <RouteProvider>
                  <CartProvider>
                    <Navbar />

                    {/* Main content grows to push footer down */}
                    <main className="min-h-screen flex-1">
                      {children}
                    </main>

                    <Footer />
                  </CartProvider>
                </RouteProvider>
              </SettingsProvider>
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}

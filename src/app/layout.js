import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

import { RingBuilderProvider } from "@/context/RingBuilderContext";
import { SaleorProvider } from "@/providers/SaleorProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <SaleorProvider>
          <RingBuilderProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </RingBuilderProvider>
        </SaleorProvider>
      </body>
    </html>
  );
}

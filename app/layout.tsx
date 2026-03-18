import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Star Mountain Roasters — Gourmet Coffee, Salt Lake City",
  description:
    "Family-owned gourmet coffee roasters in Salt Lake City, Utah since 1994. Premium single-origin beans, expertly roasted by the Starnes family.",
  openGraph: {
    title: "Star Mountain Roasters",
    description: "Gourmet Coffee Roasters · Salt Lake City · Since 1994",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${instrumentSans.variable}`}>
      <body className="bg-bg-deep text-text-primary font-body antialiased">
        {children}
      </body>
    </html>
  );
}

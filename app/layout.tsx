import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "GK Construction Group LLC | Tampa Bay General Contractor",
  description:
    "Residential & light commercial construction, remodeling, and exterior improvements throughout the Tampa Bay area. Florida Licensed General Contractor #CGC 1539267.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="bg-white text-neutral-900 font-sans antialiased overflow-x-clip selection:bg-neutral-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}

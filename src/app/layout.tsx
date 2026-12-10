import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Piyush Patel | UG AI Researcher",
  description:
    "Undergraduate AI Researcher — calibrated small language models, multilingual medical dialogue systems, and ACL 2026 research.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${newsreader.variable}`}
    >
      <body className="antialiased bg-[#060B0A] text-[#EFF0E4] selection:bg-[#7fc7e8]/25 selection:text-white">
        {children}
      </body>
    </html>
  );
}

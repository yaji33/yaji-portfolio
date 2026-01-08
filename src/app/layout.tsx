import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jay Bombales",
  description: "Portfolio Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="container mx-auto h-full border-x border-white/[0.05] flex justify-between">
            <div className="hidden md:block w-px h-full bg-white/[0.05] ml-[7%]"></div>
            <div className="hidden md:block w-px h-full bg-white/[0.05] mr-[7%]"></div>
          </div>
        </div>

        <Navbar />
        {children}
      </body>
    </html>
  );
}

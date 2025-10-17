import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import localFont from 'next/font/local';



const myFont = localFont({
  src: '/fonts/BerkeleyMono-Regular.woff2'
})

export const metadata: Metadata = {
  title: "Quiken",
  description: "Feel the experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={myFont.className}>
      <body className="antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

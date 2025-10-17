import type { Metadata } from "next";

import "./globals.css";
import Navbar from "@/components/Navbar";
import StickyFooterDemo from "@/components/fancy/footer/sticky-footer-demo"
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
         <StickyFooterDemo />
      </body>
    </html>
  );
}

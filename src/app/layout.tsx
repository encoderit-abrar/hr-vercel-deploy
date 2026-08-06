import type { Metadata } from "next";
import { Outfit, Manrope } from "next/font/google";
import "./globals.css";
import MainProvider from "@/providers/MainProvider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HR Care Platform",
  description: "Comprehensive HR & Operations Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${manrope.variable} h-full antialiased`}
    >
      <body
        data-new-gr-c-s-check-loaded="14.1315.0"
        data-gr-ext-installed=""
        cz-shortcut-listen="true"
        className="min-h-full flex flex-col"
      >
        <MainProvider>{children}</MainProvider>
      </body>
    </html>
  );
}

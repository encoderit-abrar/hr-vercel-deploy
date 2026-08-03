"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

// Routes that render their own full-bleed shell (no site Navbar/Footer).
const NO_CHROME_PREFIXES = ["/signup"];

export default function ConditionalChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hideChrome = NO_CHROME_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  if (hideChrome) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

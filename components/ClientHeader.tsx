"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";

export default function ClientHeader() {
  const pathname = usePathname();

  // The homepage has its own header
  if (pathname === "/" || pathname === "/shippers") {
    return null;
  }

  return <Header />;
}
// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import ClientHeader from "@/components/ClientHeader";

export const metadata: Metadata = {
  title: "FTLCargo | Get paid for the empty space on your truck",
  description:
    "Half full, or coming home empty? We look for a load on your route. One stop, every fee shown. No job, no fee.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning={true}
        style={{ background: "#e5e8ec" }}   // ← this reduces the flash
      >
        <ClientHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
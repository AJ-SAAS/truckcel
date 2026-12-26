// app/shippers/page.tsx
// Same page as "/", opened on the shipper side. Handy for ads and emails.
import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: "Send pallets on a truck already going there | FTLCargo",
  description:
    "Send 100 kg to 5 tons, door to door, on one truck. No warehouse in the middle. See the full price before you book.",
};

export default function Shippers() {
  return <HomePage start="shipper" />;
}

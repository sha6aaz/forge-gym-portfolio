import type { Metadata } from "next";
import { IronDistrictClient } from "@/components/sites/IronDistrictClient";

export const metadata: Metadata = {
  title: "Iron District — Powerlifting & Raw Strength Warehouse, Mumbai",
  description:
    "11,000 sq ft raw powerlifting and strength warehouse in Lower Parel, Mumbai with 14 competition racks, calibrated kilo plates, coaching, and transparent memberships.",
};

export default function IronDistrictPage() {
  return <IronDistrictClient />;
}

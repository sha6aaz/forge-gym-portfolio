import type { Metadata } from "next";
import { IronDistrictClient } from "@/components/sites/IronDistrictClient";

export const metadata: Metadata = {
  title: "Iron District — Powerlifting & Raw Strength Warehouse, Mumbai",
  description:
    "Raw powerlifting and strength gym in Lower Parel, Mumbai with calibrated plates, ten combo racks, and transparent memberships.",
};

export default function IronDistrictPage() {
  return <IronDistrictClient />;
}

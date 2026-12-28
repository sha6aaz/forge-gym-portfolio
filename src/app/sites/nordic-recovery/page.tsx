import type { Metadata } from "next";
import { NordicRecoveryClient } from "@/components/sites/NordicRecoveryClient";

export const metadata: Metadata = {
  title: "Stillness Athletic — Strength, Sauna & Cold Plunge Club, Pune",
  description:
    "Strength floor, 90°C cedar sauna, 4°C cold plunge baths, and guided breathwork in Koregaon Park, Pune.",
};

export default function NordicRecoveryPage() {
  return <NordicRecoveryClient />;
}

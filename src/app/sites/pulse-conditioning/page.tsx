import type { Metadata } from "next";
import { PulseConditioningClient } from "@/components/sites/PulseConditioningClient";

export const metadata: Metadata = {
  title: "Pulse Conditioning — Boxing, HIIT & Turf Studio, Bengaluru",
  description:
    "Small-group boxing, HIIT, and sled turf conditioning studio in Indiranagar, Bengaluru with live weekly class booking.",
};

export default function PulseConditioningPage() {
  return <PulseConditioningClient />;
}

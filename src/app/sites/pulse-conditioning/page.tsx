import type { Metadata } from "next";
import { PulseConditioningClient } from "@/components/sites/PulseConditioningClient";

export const metadata: Metadata = {
  title: "Pulse Conditioning — Boxing, HIIT & Turf Studio, Bengaluru",
  description:
    "Small-group boxing, HIIT, and 25m sled turf conditioning studio on 100ft Road, Indiranagar, Bengaluru with 12 heavy bags, max 18 per class, and live weekly booking.",
};

export default function PulseConditioningPage() {
  return <PulseConditioningClient />;
}

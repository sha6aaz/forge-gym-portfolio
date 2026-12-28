import type { Metadata } from "next";
import { ApexPersonalClient } from "@/components/sites/ApexPersonalClient";

export const metadata: Metadata = {
  title: "Apex Private Training — 1-on-1 Coaching Studio, Defence Colony",
  description:
    "Appointment-only personal training and strength studio in Defence Colony, Delhi NCR. Custom 12-week blocks, body recomposition, and mobility coaching.",
};

export default function ApexPersonalPage() {
  return <ApexPersonalClient />;
}

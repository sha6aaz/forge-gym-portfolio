import type { Metadata } from "next";
import { ApexPersonalClient } from "@/components/sites/ApexPersonalClient";

export const metadata: Metadata = {
  title: "Apex Private Training — 1-on-1 Coaching Studio, Delhi NCR",
  description:
    "Appointment-only personal training studio on Golf Course Road, Gurugram. Strength blocks, body recomposition, and mobility coaching.",
};

export default function ApexPersonalPage() {
  return <ApexPersonalClient />;
}

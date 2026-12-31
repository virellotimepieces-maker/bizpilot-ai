import { Suspense } from "react";
import { BillingPanel } from "@/components/billing-panel";
import { privateRobots } from "@/lib/marketing/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Billing · Bizlyro AI",
  description: "Bizlyro AI subscription billing for this workspace.",
  robots: privateRobots,
};

export default function BillingPage() {
  return (
    <Suspense fallback={<p className="p-8 text-sm">Loading billing…</p>}>
      <BillingPanel />
    </Suspense>
  );
}

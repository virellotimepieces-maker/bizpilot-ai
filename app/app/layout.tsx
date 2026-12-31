import { PaidAppShell } from "@/components/paid-app-shell";
import { privateRobots } from "@/lib/marketing/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workspace · Bizlyro AI",
  description: "Bizlyro AI workspace for inbox, knowledge, widget, and billing.",
  robots: privateRobots,
};

export default function AppSectionLayout({ children }: { children: React.ReactNode }) {
  return <PaidAppShell>{children}</PaidAppShell>;
}

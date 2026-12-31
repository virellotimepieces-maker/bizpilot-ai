import { AccountPanel } from "@/components/account-panel";
import { privateRobots } from "@/lib/marketing/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account · Bizlyro AI",
  description: "Bizlyro AI account settings for this workspace.",
  robots: privateRobots,
};

export default function AccountPage() {
  return <AccountPanel />;
}

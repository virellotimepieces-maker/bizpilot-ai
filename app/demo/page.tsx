import { DashboardHome } from "@/components/dashboard-home";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";

export const metadata = utilityMetadata({
  title: "Bizlyro AI demo — browser preview",
  description:
    "Browser-only preview of the Bizlyro AI desk. Knowledge stays in this browser. It is not a paid workspace and does not call an AI model.",
  path: "/demo",
  index: false,
});

export default function DemoHomePage() {
  return <DashboardHome />;
}

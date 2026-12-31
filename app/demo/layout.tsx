import { AppShell } from "@/components/app-shell";
import { DemoPresetFromQuery } from "@/components/demo-preset-from-query";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";
import { Suspense } from "react";

export const metadata = utilityMetadata({
  title: "Bizlyro AI demo — browser preview",
  description:
    "Browser-only preview of the Bizlyro AI desk. Knowledge stays in this browser. It is not a paid workspace and does not call an AI model.",
  path: "/demo",
  index: false,
});

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell basePath="/demo" demo>
      <Suspense fallback={null}>
        <DemoPresetFromQuery />
      </Suspense>
      {children}
    </AppShell>
  );
}

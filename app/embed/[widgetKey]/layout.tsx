import { privateRobots } from "@/lib/marketing/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bizlyro AI website chat",
  description: "Embedded Bizlyro AI website chat for a subscribed workspace.",
  robots: privateRobots,
};

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`html,body{height:100%;margin:0;background:transparent!important;overflow:hidden;}`}</style>
      <div className="h-full bg-transparent">{children}</div>
    </>
  );
}

import { EmailInbox } from "@/components/email-inbox";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";

export const metadata = utilityMetadata({
  title: "Bizlyro AI demo inbox preview",
  description: "Preview the Bizlyro AI inbox layout in this browser. Demo email drafts stay on this device.",
  path: "/demo/inbox",
  index: false,
});

export default function DemoInboxPage() {
  return <EmailInbox />;
}

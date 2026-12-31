import { ChatStudio } from "@/components/chat-studio";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";

export const metadata = utilityMetadata({
  title: "Bizlyro AI demo chat preview",
  description: "Preview the Bizlyro AI website chat layout in this browser. This demo does not call an AI model.",
  path: "/demo/chat",
  index: false,
});

export default function DemoChatPage() {
  return <ChatStudio />;
}

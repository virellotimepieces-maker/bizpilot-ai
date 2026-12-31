import { KnowledgeEditor } from "@/components/knowledge-editor";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";

export const metadata = utilityMetadata({
  title: "Bizlyro AI demo knowledge preview",
  description: "Preview the Bizlyro AI knowledge editor in this browser. Demo knowledge is not a paid workspace.",
  path: "/demo/knowledge",
  index: false,
});

export default function DemoKnowledgePage() {
  return <KnowledgeEditor />;
}

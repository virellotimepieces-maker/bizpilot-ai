import { SocialInbox } from "@/components/social-inbox";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";

export const metadata = utilityMetadata({
  title: "Bizlyro AI demo social preview",
  description: "Preview Bizlyro AI social drafts in this browser. Demo posts are not published to a live account.",
  path: "/demo/social",
  index: false,
});

export default function DemoSocialPage() {
  return <SocialInbox />;
}

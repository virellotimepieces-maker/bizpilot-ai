import { SignupForm } from "@/components/signup-form";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";

export const metadata = utilityMetadata({
  title: "Create a Bizlyro AI account",
  description:
    "Create a Bizlyro AI account for one business workspace. Subscribe to unlock the dashboard and website widget.",
  path: "/signup",
});

export default function SignupPage() {
  return <SignupForm />;
}

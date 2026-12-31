import { LoginForm } from "@/components/login-form";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";

export const metadata = utilityMetadata({
  title: "Sign in to Bizlyro AI",
  description: "Sign in to your Bizlyro AI workspace with the email used to create the account.",
  path: "/login",
  index: false,
});

export default function LoginPage() {
  return <LoginForm />;
}

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { utilityMetadata } from "@/lib/marketing/utility-metadata";
import Link from "next/link";

export const metadata = {
  ...utilityMetadata({
    title: "Page not found — Bizlyro AI",
    description: "That Bizlyro AI page does not exist. Return to the homepage or open a product guide.",
    path: "/",
    index: false,
  }),
  alternates: undefined,
};

export default function NotFound() {
  return (
    <div className="bizlyro-marketing min-h-full">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-heading text-4xl tracking-tight">Page not found</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          That address is not a Bizlyro AI page. The homepage and the product guides are still available.
        </p>
        <p className="mt-6 text-sm">
          <Link className="font-medium underline-offset-2 hover:underline" href="/">
            Back to bizlyro.com
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}

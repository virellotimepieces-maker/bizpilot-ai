import { MarketingFaq } from "@/components/marketing-faq";
import { ProductPreview } from "@/components/product-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ANALYTICS_POINTS,
  CAPABILITY_SECTIONS,
  HANDOFF_POINTS,
  HERO_OUTCOMES,
  HOME_METADATA,
  HOW_IT_WORKS_STEPS,
  INBOX_POINTS,
  INTEGRATION_ITEMS,
  KNOWLEDGE_POINTS,
  LANDING_DEMO,
  LANDING_HERO,
  PUBLIC_PRODUCT_NAME,
  LANDING_PRIMARY_CTA,
  LANDING_SECONDARY_CTA,
  PROBLEM_POINTS,
  PRICING_FEATURES,
  SOLUTION_POINTS,
  WHO_IT_FITS,
  WIDGET_POINTS,
  formatPlanPriceUsd,
} from "@/lib/marketing/copy";
import { INTENT_ROUTES, SEO_ROUTES } from "@/lib/marketing/seo-routes";
import { bizlyroEntityGraph } from "@/lib/marketing/site";
import { BIZLYRO_PUBLIC_ORIGIN } from "@/lib/public-origin";
import { BIZPILOT_PRO } from "@/lib/plan";
import { ArrowRight, Check, Inbox, MessageSquare, ShieldCheck, UserRoundPlus } from "lucide-react";
import Link from "next/link";

const sectionClass = "scroll-mt-24";
const wrapClass = "mx-auto w-full min-w-0 max-w-6xl px-4 sm:px-6";

const OUTCOME_ICONS = [MessageSquare, UserRoundPlus, Inbox] as const;

const INDUSTRY_CARDS = [
  {
    title: "HVAC companies",
    body: "Answer published hours and service towns, then hold the service request for the office.",
    href: "/ai-chatbot-for-hvac-companies",
    demoHref: "/demo?preset=service-northline-hvac",
    demoLabel: "Open the HVAC demo",
  },
  {
    title: "Contractors",
    body: "Repeat the published service area and take an estimate request while the crew is on a job.",
    href: "/ai-chatbot-for-contractors",
    demoHref: "/demo?preset=service-lumen",
    demoLabel: "Open the contractor demo",
  },
  {
    title: "Dental clinics",
    body: "Share published hours and visit facts. Clinical advice and unpublished fees stay with the office.",
    href: "/ai-chatbot-for-dental-clinics",
    demoHref: "/demo?preset=clinic-harbor-dental",
    demoLabel: "Open the dental demo",
  },
  {
    title: "Small businesses",
    body: "Publish hours, services, and policies, then install one website widget for the questions that arrive after hours.",
    href: "/ai-chatbot-for-small-business",
    demoHref: "/demo",
    demoLabel: "Open the local demo",
  },
] as const;

function CtaPair({ className = "" }: { className?: string }) {
  return (
    <div className={`flex min-w-0 flex-wrap gap-3 ${className}`}>
      <Button
        size="lg"
        className="px-4 shadow-sm sm:px-5"
        nativeButton={false}
        render={<Link href={LANDING_PRIMARY_CTA.href} />}
      >
        {LANDING_PRIMARY_CTA.label}
        <ArrowRight aria-hidden />
      </Button>
      <Button size="lg" variant="outline" nativeButton={false} render={<a href={LANDING_SECONDARY_CTA.href} />}>
        {LANDING_SECONDARY_CTA.label}
      </Button>
    </div>
  );
}

function HonestAiNote({ className = "" }: { className?: string }) {
  return (
    <div className={`flex min-w-0 items-start gap-3 rounded-2xl border border-[#d5e4f2] bg-[#f7fbff] px-4 py-3 ${className}`}>
      <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
      <p className="min-w-0 text-sm font-semibold leading-relaxed text-foreground sm:text-base">{LANDING_HERO.honest}</p>
    </div>
  );
}

function SectionGuide({ sectionId }: { sectionId: string }) {
  const route = SEO_ROUTES.find((item) => item.homeSectionId === sectionId);
  if (!route) return null;
  return (
    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
      <Link className="font-medium text-foreground underline-offset-2 hover:underline" href={route.path}>
        {route.label}
      </Link>
      {". "}
      {route.blurb}
    </p>
  );
}

function PointGrid({ items }: { items: readonly { title: string; body: string }[] }) {
  return (
    <ul className="mt-8 grid min-w-0 gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="min-w-0 rounded-2xl border border-[#d5e4f2] bg-white p-5 shadow-[0_1px_2px_rgba(11,31,58,0.04)]">
          <h3 className="text-base font-semibold">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export async function MarketingHome() {
  const price = formatPlanPriceUsd();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": bizlyroEntityGraph(HOME_METADATA.description, {
      price: String(BIZPILOT_PRO.amountCents / 100),
      priceCurrency: BIZPILOT_PRO.currency.toUpperCase(),
      url: `${BIZLYRO_PUBLIC_ORIGIN}/signup`,
    }),
  };

  return (
    <div className="bizlyro-marketing min-h-full min-w-0 overflow-x-hidden">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader landing />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="min-w-0">
        <section id="hero" className={`${sectionClass} relative overflow-hidden border-b border-[#d5e4f2]`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_100%_0%,#e7f1fb,transparent_55%),linear-gradient(180deg,#ffffff,#f7fbff)]"
          />
          <div className={`${wrapClass} relative py-14 sm:py-16 lg:py-20`}>
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div className="bizlyro-rise min-w-0">
                <p className="inline-flex max-w-full items-center rounded-full border border-[#d5e4f2] bg-[#f4f8fc] px-3 py-1 text-xs font-medium tracking-wide text-primary uppercase">
                  {LANDING_HERO.eyebrow}
                </p>
                <h1 className="font-heading mt-5 max-w-3xl text-balance text-3xl leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                  {LANDING_HERO.title}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {LANDING_HERO.subtitle}
                </p>
                <HonestAiNote className="mt-5 max-w-2xl" />
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground">{LANDING_HERO.entity}</p>
                <CtaPair className="mt-7" />
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground">{LANDING_HERO.ctaSupport}</p>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground">{LANDING_HERO.demoNote}</p>
              </div>
              <div className="bizlyro-rise min-w-0">
                <ProductPreview compact />
              </div>
            </div>
            <ul className="mt-10 grid min-w-0 gap-3 sm:grid-cols-3">
              {HERO_OUTCOMES.map((item, index) => {
                const Icon = OUTCOME_ICONS[index] ?? MessageSquare;
                return (
                  <li key={item.title} className="min-w-0 rounded-2xl border border-[#d5e4f2] bg-white/90 p-4">
                    <Icon className="size-4 text-primary" aria-hidden />
                    <p className="mt-3 text-sm font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="problem" className={`${sectionClass} py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">The gap</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              Your site still gets questions when you are not at the desk.
            </h2>
            <PointGrid items={PROBLEM_POINTS} />
          </div>
        </section>

        <section id="solution" className={`${sectionClass} border-y border-[#d5e4f2] bg-[#f7fbff] py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">The product</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              Train it on your business. Let it help visitors. Review what it cannot answer.
            </h2>
            <PointGrid items={SOLUTION_POINTS} />
            <ul className="mt-8 grid min-w-0 gap-2 text-sm text-muted-foreground">
              {WHO_IT_FITS.map((line) => (
                <li key={line} className="flex min-w-0 items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div id="industries" className="mt-14 scroll-mt-24">
              <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Industries</p>
              <h3 className="font-heading mt-2 text-2xl tracking-tight">Built for the businesses that answer after hours</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Each page explains what the assistant can repeat, and what stays with the owner.
              </p>
              <ul className="mt-6 grid min-w-0 gap-4 md:grid-cols-2">
                {INDUSTRY_CARDS.map((card) => (
                  <li key={card.href} className="min-w-0 rounded-2xl border border-[#d5e4f2] bg-white p-5">
                    <h4 className="text-lg font-semibold">{card.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                    <div className="mt-4 flex min-w-0 flex-wrap gap-2 text-sm">
                      <Link
                        className="inline-flex min-h-11 items-center rounded-md border border-[#d5e4f2] px-3 font-medium text-primary underline-offset-2 hover:underline"
                        href={card.href}
                      >
                        Read the guide
                      </Link>
                      <Link
                        className="inline-flex min-h-11 items-center rounded-md bg-[#123a73] px-3 font-medium text-white"
                        href={card.demoHref}
                      >
                        {card.demoLabel}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="font-heading mt-12 text-xl tracking-tight">Guides</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Longer notes on the jobs Bizlyro is built to do, including the limits of each one.
            </p>
            <ul className="mt-4 grid min-w-0 gap-4 md:grid-cols-2">
              {SEO_ROUTES.map((route) => (
                <li key={route.path} className="min-w-0 rounded-2xl border border-[#d5e4f2] bg-white p-5">
                  <Link className="font-medium underline-offset-2 hover:underline" href={route.path}>
                    {route.label}
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{route.blurb}</p>
                </li>
              ))}
              {INTENT_ROUTES.map((route) => (
                <li key={route.path} className="min-w-0 rounded-2xl border border-[#d5e4f2] bg-white p-5">
                  <Link className="font-medium underline-offset-2 hover:underline" href={route.path}>
                    {route.label}
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{route.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="product" className={`${sectionClass} py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Product</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              The desk your visitors never see, and the widget they do.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              This preview uses the real Inbox, Leads, and chat layout. Names and messages are sample copy so the page
              never pretends to show live customers.
            </p>
            <SectionGuide sectionId="product" />
            <div className="mt-8">
              <ProductPreview />
            </div>
          </div>
        </section>

        {CAPABILITY_SECTIONS.map((item) => (
          <section
            key={item.id}
            id={item.id}
            className={`${sectionClass} border-t border-[#d5e4f2] py-14 sm:py-16 ${item.id === "sales-assistant" ? "bg-[#f7fbff]" : ""}`}
          >
            <div className={`${wrapClass} max-w-3xl`}>
              <h2 className="font-heading text-2xl tracking-tight sm:text-3xl">{item.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{item.body}</p>
              <SectionGuide sectionId={item.id} />
            </div>
          </section>
        ))}

        <section id="knowledge" className={`${sectionClass} border-t border-[#d5e4f2] bg-[#f7fbff] py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Knowledge</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              The knowledge engine is the source of every safe answer.
            </h2>
            <PointGrid items={KNOWLEDGE_POINTS} />
          </div>
        </section>

        <section id="inbox" className={`${sectionClass} py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Inbox</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              A professional inbox for website chat, Gmail, and drafts.
            </h2>
            <PointGrid items={INBOX_POINTS} />
          </div>
        </section>

        <section id="handoff" className={`${sectionClass} border-y border-[#d5e4f2] bg-[#f7fbff] py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Handoff</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              AI pauses. You take the thread. Nothing is sent on your behalf.
            </h2>
            <PointGrid items={HANDOFF_POINTS} />
          </div>
        </section>

        <section id="how-it-works" className={`${sectionClass} py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">How it works</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              Account, then {PUBLIC_PRODUCT_NAME}, then knowledge, then the widget.
            </h2>
            <ol className="mt-8 grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <li key={item.step} className="min-w-0 rounded-2xl border border-[#d5e4f2] bg-white p-5">
                  <p className="text-xs font-semibold tracking-wide text-primary uppercase">Step {item.step}</p>
                  <h3 className="mt-2 text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted-foreground">
              Want the layout without paying yet?{" "}
              <Link className="font-medium text-foreground underline-offset-2 hover:underline" href={LANDING_DEMO.href}>
                {LANDING_DEMO.label}
              </Link>
              . It stays in this browser.
            </p>
          </div>
        </section>

        <section id="widget" className={`${sectionClass} border-t border-[#d5e4f2] bg-[#f7fbff] py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Widget</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              One website widget. The customer never logs in.
            </h2>
            <SectionGuide sectionId="widget" />
            <PointGrid items={WIDGET_POINTS} />
          </div>
        </section>

        <section id="integrations" className={`${sectionClass} py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Integrations</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              Gmail, Shopify, and Calendar can be connected. WooCommerce is not.
            </h2>
            <ul className="mt-8 grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INTEGRATION_ITEMS.map((item) => (
                <li key={item.name} className="min-w-0 rounded-2xl border border-[#d5e4f2] bg-white p-5">
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold">{item.name}</h3>
                    <span
                      className={
                        item.live
                          ? "rounded-md bg-[#e7f1fb] px-1.5 py-0.5 text-[11px] font-medium text-primary"
                          : "rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                      }
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="analytics" className={`${sectionClass} border-y border-[#d5e4f2] bg-[#f7fbff] py-16 sm:py-20`}>
          <div className={wrapClass}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Analytics</p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl tracking-tight sm:text-4xl">
              Numbers come from stored data, not a marketing estimate.
            </h2>
            <PointGrid items={ANALYTICS_POINTS} />
          </div>
        </section>

        <section id="pricing" className={`${sectionClass} py-16 sm:py-20`}>
          <div className={`${wrapClass} grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]`}>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">Pricing</p>
              <h2 className="font-heading mt-2 text-2xl tracking-tight sm:text-4xl">One plan. {price} per month.</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {PUBLIC_PRODUCT_NAME} is billed monthly in USD through Stripe. Create an account, then subscribe. When the{" "}
                {BIZPILOT_PRO.replyLimit}-reply allowance is used, AI stops. There is no overage invoice.
              </p>
            </div>
            <Card className="min-w-0 border-[#d5e4f2] shadow-[0_20px_50px_-36px_rgba(11,31,58,0.45)]">
              <CardHeader className="border-b border-[#d5e4f2]">
                <CardTitle className="text-lg">{PUBLIC_PRODUCT_NAME}</CardTitle>
                <CardDescription>Per business, billed monthly in USD.</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="font-heading text-4xl tracking-tight">
                  {price}
                  <span className="text-base font-sans text-muted-foreground"> USD / month</span>
                </p>
                <HonestAiNote className="mt-4" />
                <ul className="mt-4 grid gap-2">
                  {PRICING_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-5 w-full min-w-0 sm:w-auto"
                  nativeButton={false}
                  render={<Link href={LANDING_PRIMARY_CTA.href} />}
                >
                  {LANDING_PRIMARY_CTA.label}
                  <ArrowRight aria-hidden />
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="faq" className={`${sectionClass} border-t border-[#d5e4f2] bg-[#f7fbff] py-16 sm:py-20`}>
          <div className={`${wrapClass} max-w-3xl`}>
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">FAQ</p>
            <h2 className="font-heading mt-2 text-2xl tracking-tight sm:text-4xl">Straight answers before you subscribe.</h2>
            <div className="mt-8">
              <MarketingFaq />
            </div>
          </div>
        </section>

        <section id="final-cta" className={`${sectionClass} bg-[#0b1f3a] py-16 text-white sm:py-20`}>
          <div className={wrapClass}>
            <h2 className="font-heading max-w-2xl text-2xl tracking-tight sm:text-4xl">
              Answer customers and capture leads — without a front desk.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
              Get started creates the account. Stripe collects {price} USD per month for {PUBLIC_PRODUCT_NAME}. Cancel
              anytime. The demo remains a local preview if you want to see the layout first.
            </p>
            <div className="mt-7 flex min-w-0 flex-wrap gap-3">
              <Button size="lg" className="bg-white px-4 text-[#0b1f3a] hover:bg-white/90 sm:px-5" nativeButton={false} render={<Link href={LANDING_PRIMARY_CTA.href} />}>
                {LANDING_PRIMARY_CTA.label}
                <ArrowRight aria-hidden />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                nativeButton={false}
                render={<Link href={LANDING_DEMO.href} />}
              >
                {LANDING_DEMO.label}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

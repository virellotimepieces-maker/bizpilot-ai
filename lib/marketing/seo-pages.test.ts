import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { INTENT_ROUTES, SEO_ROUTES } from "./seo-routes";
import type { ResolvingMetadata } from "next";
import { SEO_PAGES, seoPageGenerateMetadata, seoPageJsonLd, seoPageMetadata } from "./seo-pages";
import { BIZLYRO_ORGANIZATION_ID, BIZLYRO_SOFTWARE_ID, BIZLYRO_WEBSITE_ID, publicSitemapUrls, sitemapXml } from "./site";
import { BIZLYRO_PUBLIC_ORIGIN } from "@/lib/public-origin";

const FORBIDDEN = [
  "Start Free",
  "Start free",
  "free trial",
  "24/7 staff",
  "guaranteed sales",
  "Shopify is connected",
  "WooCommerce is connected",
];

function visibleText(page: (typeof SEO_PAGES)[number]) {
  return [
    page.title,
    page.description,
    page.h1,
    page.lede,
    ...page.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...page.benefits.flatMap((item) => [item.title, item.body]),
    ...page.limits.flatMap((item) => [item.title, item.body]),
    ...page.steps.flatMap((item) => [item.title, item.body]),
    ...page.faqs.flatMap((item) => [item.question, item.answer]),
  ].join(" ");
}

describe("use-case landing pages", () => {
  it("publishes unique indexable pages for the target intents", async () => {
    assert.deepEqual(
      [...SEO_ROUTES, ...INTENT_ROUTES].map((route) => route.path),
      SEO_PAGES.map((page) => page.path),
    );
    assert.equal(new Set(SEO_PAGES.map((page) => page.title)).size, SEO_PAGES.length);
    assert.equal(new Set(SEO_PAGES.map((page) => page.description)).size, SEO_PAGES.length);
    assert.equal(new Set(SEO_PAGES.map((page) => page.h1)).size, SEO_PAGES.length);

    for (const page of SEO_PAGES) {
      const intent = page.intent.toLowerCase();
      assert.equal(page.label, page.intent);
      assert.match(page.title.toLowerCase(), new RegExp(intent));
      assert.match(page.description.toLowerCase(), new RegExp(intent));
      assert.match(page.h1.toLowerCase(), new RegExp(intent));
      assert.ok(page.description.length >= 120 && page.description.length <= 170, page.description);
      assert.ok(page.title.length <= 60, page.title);
      assert.match(page.title, /Bizlyro AI/);
      assert.match(page.description, /^Bizlyro AI is an /);
      assert.ok(visibleText(page).split(/\s+/).length >= 400, page.path);

      const metadata = seoPageMetadata(page);
      const canonical = `${BIZLYRO_PUBLIC_ORIGIN}${page.path}`;
      assert.equal(metadata.title, page.title);
      assert.equal(metadata.description, page.description);
      assert.equal(
        metadata.alternates && "canonical" in metadata.alternates ? metadata.alternates.canonical : "",
        canonical,
      );
      assert.equal(metadata.openGraph && "url" in metadata.openGraph ? metadata.openGraph.url : "", canonical);
      assert.equal(metadata.openGraph && "title" in metadata.openGraph ? metadata.openGraph.title : "", page.title);
      assert.equal(
        metadata.openGraph && "description" in metadata.openGraph ? metadata.openGraph.description : "",
        page.description,
      );
      assert.equal(
        metadata.openGraph && "siteName" in metadata.openGraph ? metadata.openGraph.siteName : "",
        "Bizlyro AI",
      );
      assert.equal(metadata.twitter && "title" in metadata.twitter ? metadata.twitter.title : "", page.title);
      const robots = metadata.robots;
      assert.equal(!!robots && typeof robots === "object" && robots.index === true, true);
      assert.equal(!!robots && typeof robots === "object" && robots.follow === true, true);
      const inherited = [{ url: "https://bizlyro.com/opengraph-image", width: 1200, height: 630, alt: "Bizlyro AI" }];
      const withImages = await seoPageGenerateMetadata(
        page,
        Promise.resolve({ openGraph: { images: inherited } }) as ResolvingMetadata,
      );
      assert.deepEqual(withImages.openGraph && "images" in withImages.openGraph ? withImages.openGraph.images : null, inherited);
      assert.deepEqual(withImages.twitter && "images" in withImages.twitter ? withImages.twitter.images : null, inherited);

      const jsonLd = JSON.stringify(seoPageJsonLd(page));
      assert.match(jsonLd, /"@type":"WebPage"/);
      assert.match(jsonLd, /"@type":"BreadcrumbList"/);
      assert.match(jsonLd, /"@type":"FAQPage"/);
      assert.match(jsonLd, new RegExp(canonical.replaceAll("/", "\\/")));
      assert.doesNotMatch(jsonLd, /aggregateRating|ratingValue|"@type":"Review"|award|founder|sameAs|"address"/);
      assert.match(jsonLd, new RegExp(`"@id":"${BIZLYRO_ORGANIZATION_ID}"`));
      assert.match(jsonLd, new RegExp(`"@id":"${BIZLYRO_WEBSITE_ID}"`));
      assert.match(jsonLd, new RegExp(`"@id":"${BIZLYRO_SOFTWARE_ID}"`));
      assert.match(jsonLd, /"name":"Bizlyro"/);
      assert.match(jsonLd, /"name":"Bizlyro AI"/);
      assert.match(jsonLd, /"isPartOf":\{"@id":"https:\/\/bizlyro\.com\/#website"\}/);
      assert.match(jsonLd, /"about":\{"@id":"https:\/\/bizlyro\.com\/#software"\}/);
      assert.doesNotMatch(jsonLd, /BizPilot/);
      assert.match(jsonLd, /"@type":"Offer"/);
      assert.match(jsonLd, /"price":"29.99"/);
      assert.match(jsonLd, /"priceCurrency":"USD"/);
      assert.match(jsonLd, /"url":"https:\/\/bizlyro.com\/signup"/);
      for (const faq of page.faqs) {
        assert.match(jsonLd, new RegExp(faq.question.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
      }

      const others = page.related.map((link) => link.href);
      const siblingLinks = SEO_PAGES.filter((item) => item.path !== page.path).filter((item) =>
        others.includes(item.path),
      );
      assert.ok(siblingLinks.length >= 2, page.path);
      assert.equal(page.faqs.length >= 3, true);
      assert.doesNotMatch(visibleText(page), /[★⭐]|4\.\d+\/5|as seen in|trusted by \d/i);
    }
  });

  it("adds the pages to the Bizlyro sitemap and the homepage", () => {
    const urls = publicSitemapUrls(BIZLYRO_PUBLIC_ORIGIN);
    const xml = sitemapXml(BIZLYRO_PUBLIC_ORIGIN);
    for (const route of [...SEO_ROUTES, ...INTENT_ROUTES]) {
      const url = `${BIZLYRO_PUBLIC_ORIGIN}${route.path}`;
      const entry = urls.find((item) => item.url === url);
      assert.ok(entry, url);
      assert.equal(entry.priority, 0.8);
      const lastmod = route.path === "/ai-customer-service-assistant" || route.path === "/ai-sales-assistant" || route.path === "/ai-lead-capture-for-small-business" || route.path === "/ai-chatbot-for-hvac-companies" ? "2026-12-31" : "2026-10-06";
      assert.equal(entry.lastModified.toISOString().slice(0, 10), lastmod);
      assert.match(xml, new RegExp(`<loc>${url}</loc><lastmod>${lastmod}</lastmod>`));
      assert.match(readFileSync("lib/marketing/seo-routes.ts", "utf8"), new RegExp(route.path));
      const pageSource = readFileSync(`app${route.path}/page.tsx`, "utf8");
      assert.match(pageSource, new RegExp(`seoPageByPath\\("${route.path}"\\)`));
      assert.match(pageSource, /seoPageGenerateMetadata\(page, parent\)/);
    }
    const home = readFileSync("components/marketing-home.tsx", "utf8");
    const footer = readFileSync("components/site-footer.tsx", "utf8");
    assert.match(home, /SEO_ROUTES\.map/);
    assert.match(home, /INTENT_ROUTES\.map/);
    assert.match(home, /href=\{route\.path\}/);
    assert.match(home, /<SectionGuide sectionId="product" \/>/);
    assert.match(home, /<SectionGuide sectionId=\{item\.id\} \/>/);
    assert.match(home, /<SectionGuide sectionId="widget" \/>/);
    assert.match(footer, /SEO_ROUTES\.map/);
    assert.match(footer, /href=\{route\.path\}/);
    assert.match(readFileSync("components/seo-landing.tsx", "utf8"), /<h1/);
    assert.equal(readFileSync("components/seo-landing.tsx", "utf8").split("<h1").length - 1, 1);
    assert.match(readFileSync("components/seo-landing.tsx", "utf8"), /href=\{LANDING_PRIMARY_CTA\.href\}/);
    assert.match(readFileSync("components/seo-landing.tsx", "utf8"), /ProductPreview/);
    assert.doesNotMatch(readFileSync("components/seo-landing.tsx", "utf8"), /How this helps/);
    const customer = SEO_PAGES.find((page) => page.path === "/ai-customer-service-assistant");
    const chatbot = SEO_PAGES.find((page) => page.path === "/ai-chatbot-for-small-business");
    const business = SEO_PAGES.find((page) => page.path === "/ai-business-assistant");
    const sales = SEO_PAGES.find((page) => page.path === "/ai-sales-assistant");
    assert.ok(sales);
    assert.match(visibleText(sales), /connect Shopify to sync catalog facts/);
    assert.match(visibleText(sales), /WooCommerce is not connected/);
    assert.doesNotMatch(visibleText(sales), /Shopify and WooCommerce are not live/);
    const hrefs = (page: (typeof SEO_PAGES)[number] | undefined) =>
      (page?.sections.flatMap((section) => section.links?.map((link) => link.href) ?? []) ?? []).join(" ");
    assert.match(hrefs(customer), /\/ai-sales-assistant/);
    assert.match(hrefs(customer), /\/ai-chatbot-for-small-business/);
    assert.match(hrefs(chatbot), /\/ai-sales-assistant/);
    assert.match(hrefs(business), /\/ai-customer-service-assistant/);
    assert.match(hrefs(business), /\/ai-sales-assistant/);
    assert.match(hrefs(business), /\/ai-chatbot-for-small-business/);
    assert.match(hrefs(sales), /\/ai-customer-service-assistant/);
    assert.equal(new Set(SEO_PAGES.map((page) => page.benefitsHeading)).size, SEO_PAGES.length);
    const operational = publicSitemapUrls();
    for (const route of [...SEO_ROUTES, ...INTENT_ROUTES]) {
      assert.equal(operational.some((entry) => entry.url === `${BIZLYRO_PUBLIC_ORIGIN}${route.path}`), true, route.path);
    }
    const leads = SEO_PAGES.find((page) => page.path === "/ai-lead-capture-for-small-business");
    const hvac = SEO_PAGES.find((page) => page.path === "/ai-chatbot-for-hvac-companies");
    assert.match(customer?.title ?? "", /AI Customer Service Chatbot/);
    assert.match(leads?.title ?? "", /AI Lead Capture Chatbot/);
    assert.match(hvac?.h1 ?? "", /AI chatbot for HVAC companies/);
    assert.match(readFileSync("app/ai-chatbot-for-hvac-companies/page.tsx", "utf8"), /ai-chatbot-for-hvac-companies/);
    for (const phrase of FORBIDDEN) {
      for (const file of ["lib/marketing/seo-pages.ts", "lib/marketing/intent-pages.ts"]) {
        assert.equal(readFileSync(file, "utf8").includes(phrase), false, `${file} contains "${phrase}"`);
      }
    }
    for (const page of SEO_PAGES.filter((item) => INTENT_ROUTES.some((route) => route.path === item.path))) {
      const text = visibleText(page);
      assert.match(text, /Honest AI does not invent prices, policies, promotions, or missing business facts/);
      assert.match(text, /24\/7/);
      assert.match(text, /\$29\.99/);
      assert.match(text, /lead/i);
    }
  });
});

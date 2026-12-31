import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { canonicalMarketingRedirect } from "./canonical-host";

describe("canonical marketing hosts", () => {
  it("permanently sends www and legacy marketing pages to bizlyro.com", () => {
    assert.equal(canonicalMarketingRedirect("www.bizlyro.com", "/product"), "https://bizlyro.com/product");
    assert.equal(
      canonicalMarketingRedirect("www.mybizpilotai.com", "/ai-chatbot-for-hvac-companies", "?ref=1"),
      "https://bizlyro.com/ai-chatbot-for-hvac-companies?ref=1",
    );
    assert.equal(canonicalMarketingRedirect("bizpilot-ai-mocha.vercel.app", "/"), "https://bizlyro.com/");
  });

  it("leaves widget, auth, billing, and crawler files on the legacy host", () => {
    for (const path of ["/api/stripe/webhook", "/app", "/login", "/signup", "/billing", "/embed/key", "/w/key.js", "/robots.txt", "/sitemap.xml"]) {
      assert.equal(canonicalMarketingRedirect("www.mybizpilotai.com", path), null, path);
    }
    assert.equal(canonicalMarketingRedirect("bizlyro.com", "/product"), null);
  });
});

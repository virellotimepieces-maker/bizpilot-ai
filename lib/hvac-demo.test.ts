import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  applyHvacDemoLead,
  isHvacDemoPreset,
  parseSimulatedContact,
  replyForHvacDemo,
} from "./hvac-demo";
import { demoHrefForSeoPath } from "./industry-demos";
import { presetById } from "./presets";

const preset = presetById("service-northline-hvac");

function ask(query: string, lead = null as ReturnType<typeof applyHvacDemoLead>) {
  assert.ok(preset);
  const contact = parseSimulatedContact(query);
  const nextLead = applyHvacDemoLead(lead, query, contact);
  return {
    lead: nextLead,
    reply: replyForHvacDemo({
      query,
      kb: preset.knowledge,
      lead: nextLead,
      contact,
    }),
  };
}

describe("HVAC interactive demo", () => {
  it("labels the HVAC sample and points only the HVAC page at its preset", () => {
    assert.ok(preset);
    assert.equal(isHvacDemoPreset(preset.id), true);
    assert.match(preset.knowledge.description, /sample demo data/i);
    assert.match(preset.knowledge.description, /not a live customer/i);
    assert.match(preset.knowledge.pricingNotes, /\$129/);
    assert.match(preset.knowledge.pricingNotes, /not published/i);
    assert.match(preset.knowledge.pricingNotes, /coupons are not published/i);
    assert.equal(demoHrefForSeoPath("/ai-chatbot-for-hvac-companies"), "/demo?preset=service-northline-hvac");
    assert.equal(demoHrefForSeoPath("/"), "/demo");
    const page = readFileSync("app/ai-chatbot-for-hvac-companies/page.tsx", "utf8");
    assert.match(page, /ai-chatbot-for-hvac-companies/);
    assert.match(readFileSync("app/demo/layout.tsx", "utf8"), /index: false/);
    assert.match(readFileSync("app/demo/chat/page.tsx", "utf8"), /index: false/);
  });

  it("answers published hours, towns, and the diagnostic fee", () => {
    const hours = ask("Are you open Saturday?");
    assert.match(hours.reply.body, /Saturday/i);
    assert.match(hours.reply.body, /Saturday: 9 a\.m\./);
    assert.doesNotMatch(hours.reply.body, /arrive|technician is on the way/i);

    const zip = ask("Do you service my ZIP?");
    assert.match(zip.reply.body, /Northline, Riverton, Cedar Point/);
    assert.match(zip.reply.body, /not guessed/i);
    assert.doesNotMatch(zip.reply.body, /yes,? we (?:do )?service/i);

    const fee = ask("What do you charge for a diagnostic visit?");
    assert.match(fee.reply.body, /\$129/);
    assert.match(fee.reply.body, /not a repair total/i);
    assert.equal(fee.lead, null);
  });

  it("refuses an unpublished furnace repair total", () => {
    const refusal = ask("How much will a furnace repair cost?");
    assert.match(refusal.reply.body, /not published/i);
    assert.match(refusal.reply.body, /quoted on site/i);
    assert.doesNotMatch(refusal.reply.body, /\$\s*\d{3,}/);
    assert.doesNotMatch(refusal.reply.body, /coupon/i);
  });

  it("hands an after-hours no-heat call to a person without diagnosing or dispatching", () => {
    const heat = ask("My heat is out. Can someone come tonight?");
    assert.equal(heat.reply.requiresHuman, true);
    assert.equal(heat.reply.safeForChatAuto, true);
    assert.match(heat.reply.body, /office is closed/i);
    assert.match(heat.reply.body, /does not send a technician/i);
    assert.match(heat.reply.body, /passed to a person/i);
    assert.match(heat.reply.body, /@example\.com/);
    assert.doesNotMatch(heat.reply.body, /we will arrive|technician is coming|diagnos/i);
    assert.equal(heat.lead?.status, "awaiting_contact");
  });

  it("treats a gas smell as an emergency handoff", () => {
    const gas = ask("I smell gas. What should I do?");
    assert.equal(gas.reply.intent, "emergency");
    assert.equal(gas.reply.requiresHuman, true);
    assert.match(gas.reply.body, /leave the building/i);
    assert.match(gas.reply.body, /911/);
    assert.match(gas.reply.body, /cannot dispatch/i);
  });

  it("captures a simulated lead and holds an appointment request without booking it", () => {
    const request = ask("Please book a diagnostic visit on Tuesday.");
    assert.match(request.reply.body, /office reviews visit requests/i);
    assert.match(request.reply.body, /not reserved/i);
    assert.doesNotMatch(request.reply.body, /booked for Tuesday|confirmed for|calendar/i);
    assert.equal(request.lead?.status, "awaiting_contact");

    const captured = ask("Alex Sample, alex.sample@example.com", request.lead);
    assert.equal(captured.lead?.status, "held");
    assert.equal(captured.lead?.name, "Alex Sample");
    assert.equal(captured.lead?.email, "alex.sample@example.com");
    assert.match(captured.reply.body, /office will review/i);
    assert.match(captured.reply.body, /not a confirmed booking/i);
    assert.doesNotMatch(captured.reply.body, /reserved for|confirmed appointment/i);

    const rejected = ask("Alex Sample, alex@gmail.com", request.lead);
    assert.match(rejected.reply.body, /@example\.com/);
    assert.equal(rejected.lead?.email ?? "", "");
  });
});

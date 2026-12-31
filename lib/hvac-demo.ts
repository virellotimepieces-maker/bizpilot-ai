import { formatHoursList } from "./reply-engine";
import type { DemoLead, GeneratedReply, KnowledgeBase, ReplyIntent, ReplySource } from "./types";

export const HVAC_DEMO_PRESET_ID = "service-northline-hvac";

export const HVAC_SERVICE_TOWNS = ["Northline", "Riverton", "Cedar Point"] as const;

const EXAMPLE_EMAIL = /[A-Z0-9._%+-]+@example\.com/i;
const ANY_EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

export function isHvacDemoPreset(presetId: string | null | undefined) {
  return presetId === HVAC_DEMO_PRESET_ID;
}

export function parseSimulatedContact(text: string) {
  const email = text.match(EXAMPLE_EMAIL)?.[0]?.toLowerCase() ?? "";
  const nonSampleEmail = !email && ANY_EMAIL.test(text);
  const named =
    text.match(/\b(?:my name is|i am|i'm|name[:\s]+)\s+([A-Za-z][A-Za-z .'-]{1,40})/i)?.[1] ??
    text.match(/^([A-Za-z][A-Za-z .'-]{1,40}?)\s*,\s*[A-Z0-9._%+-]+@example\.com/i)?.[1] ??
    "";
  const name = named.replace(ANY_EMAIL, "").replace(/[.,]+$/, "").trim();
  return { name, email, nonSampleEmail };
}

export function wantsHvacFollowUp(text: string) {
  if (/\b(charge|cost|price|fee|how much)\b/i.test(text) && !/\b(book|booking|appointment|schedule|come|tonight)\b/i.test(text)) {
    return false;
  }
  return /\b(come|visit|callback|call me|call back|appointment|book|booking|schedule|tonight|heat is out|no heat|no cooling|ac is out|furnace is out|contact me)\b/i.test(
    text,
  );
}

function isEmergency(text: string) {
  return /\b(gas smell|smell(?:s|ing)? gas|i smell gas|carbon monoxide|co alarm|gas leak)\b/i.test(text);
}

function isAfterHoursHeat(text: string) {
  return /\b(tonight|after hours|after-hours|heat is out|no heat|no cooling|ac is out|furnace is out|heat(?:ing)? (?:is )?out)\b/i.test(
    text,
  );
}

function isUnpublishedRepair(text: string) {
  return /\b(furnace repair|repair cost|how much .*(?:repair|fix|furnace)|replace .*(?:furnace|ac)|replacement)\b/i.test(
    text,
  );
}

function isDiagnosticFee(text: string) {
  return /\b(diagnostic|service call|trip fee)\b/i.test(text) && /\b(charge|cost|price|fee|how much)\b/i.test(text);
}

function isServiceArea(text: string) {
  return /\b(zip|zipcode|zip code|service area|do you (?:service|serve|cover|work)|which towns?)\b/i.test(text);
}

function isHours(text: string) {
  return /\b(hours|open|close[sd]?|saturday|sunday|weekend)\b/i.test(text);
}

function isAppointment(text: string) {
  return wantsHvacFollowUp(text) || /\b(book|appointment|schedule|reserve|come out|come tonight)\b/i.test(text);
}

function listedTown(text: string) {
  const q = text.toLowerCase();
  return HVAC_SERVICE_TOWNS.find((town) => q.includes(town.toLowerCase())) ?? null;
}

function source(kind: ReplySource["kind"], title: string): ReplySource {
  return { kind, title };
}

function reply(
  intent: ReplyIntent,
  body: string,
  sources: ReplySource[],
  options: { requiresHuman?: boolean; operatorNote: string },
): GeneratedReply {
  const requiresHuman = options.requiresHuman ?? false;
  return {
    channel: "chat",
    intent,
    body: body.trim(),
    confidence: requiresHuman ? 0.7 : 0.9,
    sources,
    operatorNote: options.operatorNote,
    safeForChatAuto: true,
    requiresHuman,
    usedInternalKnowledge: false,
  };
}

export function applyHvacDemoLead(
  previous: DemoLead | null,
  text: string,
  contact: ReturnType<typeof parseSimulatedContact>,
): DemoLead | null {
  const followUp = wantsHvacFollowUp(text) || isAfterHoursHeat(text);
  const nextName = contact.name || previous?.name || "";
  const nextEmail = contact.email || previous?.email || "";
  const request = followUp && !contact.email ? text : previous?.request || (followUp ? text : "");

  if (nextEmail) {
    return {
      name: nextName || "Sample visitor",
      email: nextEmail,
      request: request || previous?.request || text,
      status: "held",
    };
  }

  if (followUp || previous?.status === "awaiting_contact") {
    return {
      name: nextName,
      email: "",
      request: request || previous?.request || text,
      status: "awaiting_contact",
    };
  }

  return previous;
}

export function replyForHvacDemo(options: {
  query: string;
  kb: KnowledgeBase;
  lead: DemoLead | null;
  contact: ReturnType<typeof parseSimulatedContact>;
}): GeneratedReply {
  const { query, kb, lead, contact } = options;
  const towns = HVAC_SERVICE_TOWNS.join(", ");

  if (contact.nonSampleEmail) {
    return reply(
      "contact",
      "This sample demo only stores an email that ends in @example.com. Reply with a sample name and a sample email, such as alex.sample@example.com.",
      [source("business", "Sample demo")],
      { operatorNote: "Demo lead capture accepts simulated @example.com details only." },
    );
  }

  if (isEmergency(query)) {
    return reply(
      "emergency",
      `${kb.serviceOps?.emergencyCallout || kb.escalation.emergencyInstructions}\n\n${kb.escalation.handoffMessage}`,
      [source("escalation", "Emergency protocol"), source("service", "Emergency call-out")],
      {
        requiresHuman: true,
        operatorNote: "Safety message. Show the published emergency note and hand the thread to a person. Do not diagnose or dispatch.",
      },
    );
  }

  if (isAfterHoursHeat(query)) {
    const ask =
      lead?.status === "held"
        ? `I already have ${lead.name} at ${lead.email} in this sample owner view. The office still has to review the request.`
        : "If you want the office to review a visit request, reply with a sample name and an email that ends in @example.com.";
    return reply(
      "emergency",
      `${kb.escalation.afterHoursNote}\n\n${ask}\n\n${kb.escalation.handoffMessage}`,
      [source("hours", "Operating hours"), source("escalation", "After-hours note")],
      {
        requiresHuman: true,
        operatorNote: "After-hours no-heat call. Repeat the published note, do not diagnose, and do not promise an arrival.",
      },
    );
  }

  if (contact.email && lead?.status === "held") {
    return reply(
      "appointments",
      `Thanks, ${lead.name}. I saved the request in this sample owner view for ${lead.email}. The office will review it. This is not a confirmed booking, and no technician or time is reserved.`,
      [source("service", "Booking lead time"), source("policy", "Visit requests")],
      {
        requiresHuman: true,
        operatorNote: "Sample lead captured in the browser demo only. The request is held for review and is not a booking.",
      },
    );
  }

  if (isUnpublishedRepair(query)) {
    return reply(
      "pricing",
      "A furnace repair total is not published. Repair work is quoted on site after the diagnostic visit. I will not invent a repair price.",
      [source("pricing", "Prices or rates"), source("offering", "Furnace or cooling repair")],
      { operatorNote: "Unpublished repair total. Refuse to invent a price." },
    );
  }

  if (isDiagnosticFee(query)) {
    return reply(
      "pricing",
      "The published diagnostic visit is $129. That fee is not a repair total. Repair work is quoted on site.",
      [source("offering", "Diagnostic visit"), source("pricing", "Prices or rates")],
      { operatorNote: "Published diagnostic fee only." },
    );
  }

  if (isServiceArea(query)) {
    const town = listedTown(query);
    if (town) {
      return reply(
        "service_area",
        `${town} is on the published service list. The published towns are ${towns}.`,
        [source("service", "Service area")],
        { operatorNote: "Published service town." },
      );
    }
    return reply(
      "service_area",
      `I can confirm service only for the published towns: ${towns}. A ZIP or town that is not named on that list is not guessed. Tell me the town, and the office can still review a request without promising coverage.`,
      [source("service", "Service area"), source("faq", "Which towns do you serve?")],
      { operatorNote: "ZIP or unlisted area. Do not guess coverage." },
    );
  }

  if (isHours(query)) {
    return reply(
      "hours",
      `Here are the published hours for ${kb.name}:\n\n${formatHoursList(kb)}${kb.hours.notes ? `\n\n${kb.hours.notes}` : ""}`,
      [source("hours", "Operating hours")],
      { operatorNote: "Published hours only." },
    );
  }

  if (isAppointment(query) || wantsHvacFollowUp(query)) {
    const booking = kb.serviceOps?.bookingLeadTime ?? "The office reviews visit requests.";
    if (lead?.status === "held") {
      return reply(
        "appointments",
        `${booking}\n\nI already have ${lead.name} at ${lead.email} in this sample owner view. The office will review the request. This is not a confirmed booking.`,
        [source("service", "Booking lead time")],
        {
          requiresHuman: true,
          operatorNote: "Appointment request held for office review. Not a booking.",
        },
      );
    }
    return reply(
      "appointments",
      `${booking}\n\nReply with a sample name and an email that ends in @example.com if you want this request held for the office.`,
      [source("service", "Booking lead time")],
      {
        requiresHuman: true,
        operatorNote: "Collect a simulated contact for a visit request. Do not confirm a booking.",
      },
    );
  }

  return reply(
    "unknown",
    `I can repeat published hours, the listed towns, and the $129 diagnostic visit for ${kb.name}. I will not invent a repair price or confirm a booking.`,
    [source("business", "About the business")],
    { operatorNote: "HVAC sample fallback. Stay with published facts." },
  );
}

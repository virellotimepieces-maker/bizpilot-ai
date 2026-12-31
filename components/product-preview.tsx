"use client";

import { DESK_NAV } from "@/lib/ui/desk-nav";
import { PRODUCT_PREVIEW_LABEL } from "@/lib/marketing/copy";
import { MessageCircle } from "lucide-react";
import { useId, useState } from "react";

const SAMPLE_MESSAGES = [
  {
    role: "visitor" as const,
    text: "What time do you open on Saturday?",
  },
  {
    role: "assistant" as const,
    text: "Saturday hours are 9:00–14:00.",
  },
  {
    role: "visitor" as const,
    text: "Can I get a quote for a kitchen install?",
  },
  {
    role: "assistant" as const,
    text: "I can take your details and send the request to the business. I will not confirm a price or a booking from chat.",
  },
];

const SAMPLE_THREADS = [
  { from: "Website", status: "Open", preview: "Quote request — kitchen install" },
  { from: "Website", status: "Waiting on you", preview: "Talk to a person" },
];

const SAMPLE_LEADS = [
  { name: "Maya R.", intent: "Quote request", status: "New" },
  { name: "Jordan P.", intent: "Hours question", status: "Follow-up" },
];

const VIEWS = [
  { id: "chat", label: "Website chat" },
  { id: "inbox", label: "Workspace" },
] as const;

export function ProductPreview({ compact = false }: { compact?: boolean }) {
  const [view, setView] = useState<(typeof VIEWS)[number]["id"]>("chat");
  const labelId = useId();

  return (
    <div className="min-w-0">
      <div className="mb-3 flex min-w-0 flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {PRODUCT_PREVIEW_LABEL}
        </p>
        <div
          role="tablist"
          aria-labelledby={labelId}
          className="inline-flex rounded-full border bg-card p-1"
        >
          <span id={labelId} className="sr-only">
            Preview view
          </span>
          {VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={view === item.id}
              className={
                view === item.id
                  ? "rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
                  : "rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
              }
              onClick={() => setView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-[1.5rem] border border-[#d5e4f2] bg-[linear-gradient(180deg,#ffffff,#f4f8fc)] p-3 shadow-[0_24px_60px_-36px_rgba(11,31,58,0.45)] sm:p-4">
        {view === "chat" ? <ChatPreview compact={compact} /> : <WorkspacePreview compact={compact} />}
      </div>
    </div>
  );
}

function ChatPreview({ compact }: { compact: boolean }) {
  return (
    <div
      className={`mx-auto flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#d5e4f2] bg-white text-[#0b1f3a] shadow-sm ${
        compact ? "max-w-md" : "max-w-lg"
      }`}
    >
      <div className="flex items-center gap-2 bg-[#0b1f3a] px-3 py-3 text-white">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15">
          <MessageCircle className="size-4" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium">Chat</p>
          <p className="text-xs text-white/75">Powered by Bizlyro AI</p>
        </div>
        <span className="ml-auto rounded-md bg-white/15 px-1.5 py-0.5 text-[11px] font-medium">Sample</span>
      </div>
      <div className={`space-y-2 bg-[#f7fbff] p-3 ${compact ? "min-h-64" : "min-h-80"}`}>
        {SAMPLE_MESSAGES.map((row) => (
          <p
            key={row.text}
            className={
              row.role === "visitor"
                ? "ml-auto w-fit max-w-[85%] rounded-2xl bg-[#123a73] px-3.5 py-2.5 text-sm leading-relaxed text-white"
                : "mr-auto w-fit max-w-[90%] rounded-2xl border border-[#d5e4f2] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#0b1f3a]"
            }
          >
            {row.text}
          </p>
        ))}
      </div>
      <div className="flex gap-2 border-t border-[#d5e4f2] bg-white p-3">
        <span className="flex h-11 min-w-0 flex-1 items-center rounded-md border border-[#d5e4f2] bg-[#f7fbff] px-3 text-sm text-[#5b7190]">
          Message…
        </span>
        <span className="inline-flex h-11 items-center rounded-md bg-[#123a73] px-4 text-sm font-medium text-white">
          Send
        </span>
      </div>
    </div>
  );
}

function WorkspacePreview({ compact }: { compact: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#d5e4f2] bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-[#d5e4f2] bg-[#f7fbff] px-3 py-2.5">
        <span className="flex gap-1" aria-hidden="true">
          <span className="size-2 rounded-full bg-[#d5e4f2]" />
          <span className="size-2 rounded-full bg-[#d5e4f2]" />
          <span className="size-2 rounded-full bg-[#d5e4f2]" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#0b1f3a]">Inbox</p>
          <p className="text-xs text-[#5b7190]">Workspace layout</p>
        </div>
        <span className="ml-auto rounded-md bg-[#e7f1fb] px-1.5 py-0.5 text-[11px] font-medium text-[#123a73]">
          Sample
        </span>
      </div>
      <div className={`grid min-w-0 ${compact ? "" : "sm:grid-cols-[11rem_minmax(0,1fr)]"}`}>
        <nav className={`border-[#d5e4f2] bg-[#f7fbff] p-2 ${compact ? "hidden" : "hidden sm:block"}`} aria-hidden="true">
          <ul className="grid gap-0.5">
            {DESK_NAV.slice(0, 6).map((item) => {
              const Icon = item.icon;
              const active = item.id === "inbox";
              return (
                <li
                  key={item.id}
                  className={
                    active
                      ? "flex items-center gap-2 rounded-md bg-[#e7f1fb] px-2.5 py-2 text-sm font-medium text-[#123a73]"
                      : "flex items-center gap-2 rounded-md px-2.5 py-2 text-sm text-[#5b7190]"
                  }
                >
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="min-w-0 p-3 sm:p-4">
          <p className="text-xs font-medium tracking-wide text-[#5b7190] uppercase">Open threads</p>
          <ul className="mt-2 grid gap-2">
            {SAMPLE_THREADS.map((thread) => (
              <li key={thread.preview} className="min-w-0 rounded-lg border border-[#d5e4f2] bg-white px-3 py-2.5">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <span className="text-xs text-[#5b7190]">{thread.from}</span>
                  <span className="rounded-md bg-[#f3f7fc] px-1.5 py-0.5 text-[11px] font-medium text-[#0b1f3a]">
                    {thread.status}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm text-[#0b1f3a]">{thread.preview}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs font-medium tracking-wide text-[#5b7190] uppercase">Leads</p>
          <ul className="mt-2 grid gap-2">
            {SAMPLE_LEADS.map((lead) => (
              <li
                key={lead.name}
                className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-[#d5e4f2] bg-white px-3 py-2.5"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-[#0b1f3a]">{lead.name}</span>
                  <span className="text-xs text-[#5b7190]">{lead.intent}</span>
                </span>
                <span className="shrink-0 rounded-md bg-[#f3f7fc] px-1.5 py-0.5 text-[11px] font-medium text-[#0b1f3a]">
                  {lead.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

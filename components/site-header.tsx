"use client";

import { Button } from "@/components/ui/button";
import { DeskMark } from "@/components/desk-mark";
import { PUBLIC_MARK, PUBLIC_PRODUCT_NAME } from "@/lib/marketing/copy";
import { StoreLiveHeaderBadge, StoreLivePublicStrip } from "@/components/store-live-status";
import {
  LANDING_NAV,
  LANDING_PRIMARY_CTA,
  LANDING_SIGN_IN,
  LANDING_DEMO,
} from "@/lib/marketing/copy";
import Link from "next/link";
import { useState } from "react";

export function SiteHeader({
  signedIn = false,
  landing = false,
}: {
  signedIn?: boolean;
  landing?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#d5e4f2] bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full min-w-0 max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <DeskMark href="/" name={PUBLIC_PRODUCT_NAME} mark={PUBLIC_MARK} />
          <StoreLiveHeaderBadge />
        </div>
        <nav className="hidden min-w-0 items-center gap-1 lg:flex" aria-label="Site">
          {landing
            ? LANDING_NAV.map((item) => (
                <Button
                  key={item.href}
                  variant="ghost"
                  size="sm"
                  nativeButton={false}
                  render={<a href={item.href} />}
                >
                  {item.label}
                </Button>
              ))
            : (
                <Button variant="ghost" size="sm" nativeButton={false} render={<Link href={LANDING_DEMO.href} />}>
                  Demo
                </Button>
              )}
          {signedIn ? (
            <>
              <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/app" />}>
                Dashboard
              </Button>
              <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/billing" />}>
                Billing
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" nativeButton={false} render={<Link href={LANDING_SIGN_IN.href} />}>
                {LANDING_SIGN_IN.label}
              </Button>
              <Button size="sm" nativeButton={false} render={<Link href={LANDING_PRIMARY_CTA.href} />}>
                {LANDING_PRIMARY_CTA.label}
              </Button>
            </>
          )}
        </nav>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </Button>
      </div>
      {open ? (
        <nav id="site-menu" className="grid gap-2 border-t border-[#d5e4f2] bg-white px-4 py-3 lg:hidden" aria-label="Site menu">
          {landing
            ? LANDING_NAV.map((item) => (
                <a key={item.href} className="rounded-md px-2 py-2 text-sm font-medium" href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              ))
            : (
                <Link className="rounded-md px-2 py-2 text-sm font-medium" href={LANDING_DEMO.href} onClick={() => setOpen(false)}>
                  Demo
                </Link>
              )}
          {signedIn ? (
            <>
              <Link className="rounded-md px-2 py-2 text-sm font-medium" href="/app" onClick={() => setOpen(false)}>
                Dashboard
              </Link>
              <Link className="rounded-md px-2 py-2 text-sm font-medium" href="/billing" onClick={() => setOpen(false)}>
                Billing
              </Link>
            </>
          ) : (
            <>
              <Link className="rounded-md px-2 py-2 text-sm font-medium" href={LANDING_SIGN_IN.href} onClick={() => setOpen(false)}>
                {LANDING_SIGN_IN.label}
              </Link>
              <Link
                className="rounded-md bg-[#123a73] px-3 py-2 text-sm font-medium text-white"
                href={LANDING_PRIMARY_CTA.href}
                onClick={() => setOpen(false)}
              >
                {LANDING_PRIMARY_CTA.label}
              </Link>
            </>
          )}
        </nav>
      ) : null}
      <StoreLivePublicStrip />
    </header>
  );
}

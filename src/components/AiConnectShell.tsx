"use client";

import React, { createContext, useContext, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiConnect } from "@tensorpass/aiconnect";
import {
  AiChatPanel,
  AiConnectProvider,
  ConnectButton,
  type AiModuleHandle,
} from "@tensorpass/aiconnect-react";
import {
  renderReservationApproval,
  renderRestaurantToolResults,
} from "@/components/ToolResultCards";

interface NusantarenzAiContextValue {
  askPanel: (question: string) => void;
  openPanel: () => void;
}

const NusantarenzAiContext = createContext<NusantarenzAiContextValue | null>(null);

export function useNusantarenzAi() {
  const ctx = useContext(NusantarenzAiContext);
  if (!ctx) {
    throw new Error("useNusantarenzAi must be used within AiConnectShell");
  }
  return ctx;
}

export function getTomorrowDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export const NUSANTARENZ_TOOL_LABELS: Record<string, string> = {
  list_locations: "Checking Nusantarenz branches",
  get_location: "Fetching branch details and hours",
  get_menu: "Searching menu and allergen filters",
  check_availability: "Checking table availability",
  reserve_table: "Booking simulated table reservation",
};

const NUSANTARENZ_GUARDS = { visibleTools: [] as string[] };

export const NUSANTARENZ_SYSTEM_PROMPT = `You are the warm, knowledgeable dining concierge for Nusantarenz Kitchen & Coffee, a contemporary Indonesian restaurant and archipelago coffee group with three branches:
- Kemang in South Jakarta
- BSD Breeze in Tangerang Selatan
- Menteng in Central Jakarta

Use the restaurant information sources to confirm branch details, dishes, allergens, prices in Indonesian Rupiah (IDR), and table availability before answering. Never invent dishes, prices, or opening hours.
For a booking, check availability first, gather the branch, date, time, party size, guest name, and phone number, then ask the guest to approve before completing it.`;

export function AiConnectShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const panelRef = useRef<AiModuleHandle>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const client = useMemo(() => new AiConnect(), []);
  const tomorrow = useMemo(() => getTomorrowDateString(), []);

  const contextValue = useMemo<NusantarenzAiContextValue>(
    () => ({
      askPanel: (question: string) => {
        setPanelOpen(true);
        setTimeout(() => {
          panelRef.current?.ask(question);
        }, 50);
      },
      openPanel: () => setPanelOpen(true),
    }),
    []
  );

  const navItems = [
    { href: "/", label: "Dining" },
    { href: "/menu", label: "Menu" },
    { href: "/locations", label: "Locations" },
  ];

  return (
    <AiConnectProvider client={client} locale="en">
      <NusantarenzAiContext.Provider value={contextValue}>
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-30 border-b border-[#E3E1DB] bg-[#FAF9F6]/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
              <Link
                href="/"
                className="font-display text-xl font-medium tracking-tight text-[#161A18]"
              >
                Nusantarenz
              </Link>

              <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`border-b-2 py-1 text-sm transition-colors ${
                        active
                          ? "border-[#12352B] font-medium text-[#161A18]"
                          : "border-transparent text-[#565E5A] hover:text-[#161A18]"
                      }`}
              aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPanelOpen(true)}
                  className="rounded-lg border border-[#E3E1DB] bg-[#FAF9F6] px-3.5 py-1.5 text-sm font-medium text-[#161A18] transition hover:border-[#12352B] hover:text-[#12352B]"
                >
                  Concierge
                </button>
                <ConnectButton />
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 border-t border-[#E3E1DB] px-4 py-2 md:hidden">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-xs ${
                      active ? "font-semibold text-[#12352B]" : "text-[#565E5A]"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-[#E3E1DB] bg-[#F2F0EA]/60">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-xs text-[#565E5A] sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="space-y-1">
                <p className="font-display text-sm font-medium text-[#161A18]">
                  Nusantarenz Kitchen &amp; Coffee
                </p>
                <p>
                  Fictional restaurant details and simulated reservations. Please confirm allergens
                  with restaurant staff.
                </p>
              </div>
            </div>
          </footer>

          <AiChatPanel
            ref={panelRef}
            open={panelOpen}
            hideLauncher
            onOpenChange={(nextOpen) => setPanelOpen(nextOpen)}
            mcp="/api/mcp"
            guards={NUSANTARENZ_GUARDS}
            system={NUSANTARENZ_SYSTEM_PROMPT}
            title="Nusantarenz Concierge"
            intro="Ask about branches in Kemang, BSD Breeze, or Menteng, filter dishes by allergens, or book a simulated table with approval."
            placeholder="Ask about dishes or allergens"
            launcherLabel="Concierge"
            suggestions={[
              "Show me vegetarian dishes without peanuts",
              `Check tables at Kemang for 4 guests on ${tomorrow} at 19:30`,
              "Which branch has a private dining room?",
            ]}
            toolLabels={NUSANTARENZ_TOOL_LABELS}
            approval={{
              mode: "ask",
              rules: [{ tool: "reserve_table", effect: "ask" }],
            }}
            approvalDetails={renderReservationApproval}
            renderToolResults={(turn) => renderRestaurantToolResults(turn)}
            credit={{}}
          />
        </div>
      </NusantarenzAiContext.Provider>
    </AiConnectProvider>
  );
}

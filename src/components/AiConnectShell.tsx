"use client";

import React, { createContext, useContext, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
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
import { LiveJakartaClock, PaperGrainOverlay } from "@/components/MotionPrimitives";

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
    { href: "/menu", label: "Menu" },
    { href: "/locations", label: "Houses" },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <AiConnectProvider client={client} locale="en">
        <NusantarenzAiContext.Provider value={contextValue}>
          <PaperGrainOverlay />
          <div className="flex min-h-screen flex-col bg-[#EAE4D7] text-[#11100E]">
            <header className="sticky top-0 z-30 border-b border-[#11100E] bg-[#EAE4D7]/95 backdrop-blur-sm">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
                <div className="flex items-center gap-4">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2.5 text-[#11100E]"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect x="0.75" y="0.75" width="16.5" height="16.5" stroke="#11100E" strokeWidth="1.5" />
                      <rect x="12" y="3" width="3" height="3" fill="#C23B22" />
                    </svg>
                    <span className="font-display text-2xl font-normal tracking-[-0.02em]">
                      Nusantarenz
                    </span>
                  </Link>
                  <span className="hidden h-4 w-px bg-[#CFC7B8] sm:inline-block" aria-hidden="true" />
                  <div className="hidden sm:block">
                    <LiveJakartaClock />
                  </div>
                </div>

                <div className="flex items-center gap-5 sm:gap-7">
                  <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
                    {navItems.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={`border-b py-0.5 text-sm transition-colors ${
                            active
                              ? "border-[#C23B22] font-medium text-[#11100E]"
                              : "border-transparent text-[#57524A] hover:text-[#11100E]"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setPanelOpen(true)}
                      className="border-b border-transparent py-0.5 text-sm text-[#57524A] transition-colors hover:text-[#11100E]"
                    >
                      Reserve
                    </button>
                  </nav>

                  <ConnectButton />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#CFC7B8] px-5 py-2 md:hidden">
                <div className="flex items-center gap-6">
                  {navItems.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`text-xs ${
                          active ? "font-semibold text-[#C23B22]" : "text-[#57524A]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setPanelOpen(true)}
                    className="text-xs text-[#57524A] hover:text-[#11100E]"
                  >
                    Reserve
                  </button>
                </div>
                <LiveJakartaClock />
              </div>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t border-[#11100E] bg-[#11100E] text-[#EAE4D7]">
              <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 text-xs sm:flex-row sm:items-end sm:justify-between sm:px-8">
                <div className="space-y-2">
                  <p className="font-display text-2xl font-normal text-white">
                    Nusantarenz Kitchen &amp; Coffee
                  </p>
                  <p className="text-[#A8A296]">
                    Kemang · BSD Breeze · Menteng — Open daily from 10:00 WIB.
                  </p>
                </div>
                <p className="max-w-md text-[#A8A296] sm:text-right">
                  Fictional restaurant details and simulated reservations. Please confirm allergens
                  with restaurant staff.
                </p>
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
              launcherLabel="Reserve"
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
    </MotionConfig>
  );
}

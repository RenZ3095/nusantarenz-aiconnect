"use client";

import { LOCATIONS } from "@/lib/restaurant";
import { useNusantarenzAi } from "@/components/AiConnectShell";

export function LocationCards() {
  const { askPanel } = useNusantarenzAi();

  return (
    <div className="divide-y divide-[#E3E1DB] border-y border-[#E3E1DB]">
      {LOCATIONS.map((loc) => (
        <article
          key={loc.id}
          className="grid gap-6 py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-start"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#12352B]">{loc.city}</p>
            <h2 className="font-display text-2xl font-medium text-[#161A18]">
              {loc.name}
            </h2>
            <p className="pt-1 text-xs text-[#565E5A]">{loc.hours}</p>
            <p className="text-xs text-[#565E5A]">{loc.phone}</p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="leading-relaxed text-[#565E5A]">{loc.vibe}</p>
            <p className="text-xs font-medium text-[#161A18]">{loc.address}</p>
            <p className="text-xs text-[#565E5A]">
              {loc.seatingCapacity} seats, 100% halal certified.{" "}
              {loc.features.join(", ")}.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <button
              type="button"
              onClick={() =>
                askPanel(
                  `Check available tables at ${loc.name} for 4 guests tonight.`
                )
              }
              className="rounded-lg bg-[#12352B] px-4 py-2 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#0C261F]"
            >
              Check tables
            </button>
            <button
              type="button"
              onClick={() =>
                askPanel(
                  `Show signature dishes available at ${loc.name}.`
                )
              }
              className="text-xs font-medium text-[#12352B] hover:underline"
            >
              Ask about the menu
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

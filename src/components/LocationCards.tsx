"use client";

import { LOCATIONS } from "@/lib/restaurant";
import { useNusantarenzAi } from "@/components/AiConnectShell";

export function LocationCards() {
  const { askPanel } = useNusantarenzAi();

  return (
    <div className="divide-y divide-[#CFC7B8] border-y border-[#11100E]">
      {LOCATIONS.map((loc, idx) => (
        <article
          key={loc.id}
          className="grid gap-6 py-9 md:grid-cols-[1fr_1.4fr_auto] md:items-start"
        >
          <div className="space-y-1">
            <div className="flex items-baseline gap-2 text-xs">
              <span className="font-semibold text-[#C23B22] tabular-nums">0{idx + 1}</span>
              <span className="text-[#57524A]">{loc.city}</span>
            </div>
            <h2 className="font-display text-3xl font-normal text-[#11100E]">
              {loc.name}
            </h2>
            <p className="pt-1 text-xs text-[#57524A] tabular-nums">{loc.hours}</p>
            <p className="text-xs text-[#57524A] tabular-nums">{loc.phone}</p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="leading-relaxed text-[#57524A]">{loc.vibe}</p>
            <p className="text-xs font-medium text-[#11100E]">{loc.address}</p>
            <p className="text-xs text-[#57524A]">
              {loc.seatingCapacity} seats, 100% halal certified. {loc.features.join(", ")}.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <button
              type="button"
              onClick={() =>
                askPanel(`Check available tables at ${loc.name} for 4 guests tonight.`)
              }
              className="bg-[#11100E] px-5 py-2.5 text-sm font-medium text-[#EAE4D7] transition-colors hover:bg-[#C23B22]"
            >
              Check tables
            </button>
            <button
              type="button"
              onClick={() => askPanel(`Show signature dishes available at ${loc.name}.`)}
              className="text-xs font-medium text-[#11100E] underline underline-offset-4 hover:text-[#C23B22]"
            >
              Ask about the menu
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

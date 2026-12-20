"use client";

import { useMemo } from "react";
import { AiSearch } from "@tensorpass/aiconnect-react";
import {
  getTomorrowDateString,
  NUSANTARENZ_SYSTEM_PROMPT,
  NUSANTARENZ_TOOL_LABELS,
} from "@/components/AiConnectShell";
import {
  renderReservationApproval,
  renderRestaurantToolResults,
} from "@/components/ToolResultCards";

export function HomeSearchBar() {
  const tomorrow = useMemo(() => getTomorrowDateString(), []);

  const suggestions = useMemo(
    () => [
      `Dinner for 4 on ${tomorrow} at 19:30 in Kemang, 1 vegetarian and 1 peanut-free. Suggest dishes and check tables.`,
      "Show all three Jakarta branches",
      "Vegan dishes under Rp 120.000",
      "Which branch has private dining?",
    ],
    [tomorrow]
  );

  return (
    <section className="border-b border-[#11100E] bg-[#F4F0E6] py-14">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[4fr_8fr] lg:items-start">
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#11100E]">
            <span className="h-2 w-2 bg-[#C23B22]" aria-hidden="true" />
            <span>The Concierge Desk</span>
          </div>
          <h2 className="font-display text-3xl font-normal leading-[1.08] tracking-tight text-[#11100E] sm:text-4xl">
            Tell the desk what your table needs
          </h2>
          <p className="text-sm leading-relaxed text-[#57524A]">
            Filter dishes by allergens, compare our three dining houses, or check table times.
          </p>
        </div>

        <div className="nrz-search-frame">
          <AiSearch
            mcp="/api/mcp"
            system={NUSANTARENZ_SYSTEM_PROMPT}
            placeholder="Ask about dishes or allergens"
            guards={{ visibleTools: [] }}
            suggestions={suggestions}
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
      </div>
    </section>
  );
}

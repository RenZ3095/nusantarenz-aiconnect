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
    <section className="border-y border-[#E3E1DB] py-8">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-xl font-medium text-[#161A18]">
          Ask the dining concierge
        </h2>
        <p className="text-xs text-[#565E5A]">
          Search dishes, filter allergens, or check table times at any of our three houses.
        </p>
      </div>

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
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { AiChatInline } from "@tensorpass/aiconnect-react";
import { formatIdr, MENU_ITEMS, type MenuCategory } from "@/lib/restaurant";
import {
  NUSANTARENZ_SYSTEM_PROMPT,
  NUSANTARENZ_TOOL_LABELS,
  useNusantarenzAi,
} from "@/components/AiConnectShell";
import {
  renderReservationApproval,
  renderRestaurantToolResults,
} from "@/components/ToolResultCards";

const CATEGORIES: Array<{ id: MenuCategory | "all"; label: string }> = [
  { id: "all", label: "All dishes" },
  { id: "mains", label: "Mains" },
  { id: "shareables", label: "Shareables" },
  { id: "coffee", label: "Coffee & tonics" },
  { id: "desserts", label: "Desserts" },
];

const ALLERGEN_FILTERS = ["peanuts", "shellfish", "dairy", "gluten", "soy"];

export function MenuExplorer() {
  const { askPanel } = useNusantarenzAi();
  const [category, setCategory] = useState<MenuCategory | "all">("all");
  const [excludedAllergens, setExcludedAllergens] = useState<string[]>([]);

  const toggleAllergen = (allergen: string) => {
    setExcludedAllergens((prev) =>
      prev.includes(allergen)
        ? prev.filter((a) => a !== allergen)
        : [...prev, allergen]
    );
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (
        excludedAllergens.length > 0 &&
        item.allergens.some((a) => excludedAllergens.includes(a))
      ) {
        return false;
      }
      return true;
    });
  }, [category, excludedAllergens]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-start">
      <div>
        <div className="mb-6 space-y-4 border-b border-[#E3E1DB] pb-5">
          <div className="flex flex-wrap gap-5">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={active}
                  className={`border-b-2 pb-1.5 text-sm transition ${
                    active
                      ? "border-[#12352B] font-semibold text-[#161A18]"
                      : "border-transparent text-[#565E5A] hover:text-[#161A18]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#565E5A]">Hide dishes containing:</span>
            {ALLERGEN_FILTERS.map((allergen) => {
              const active = excludedAllergens.includes(allergen);
              return (
                <button
                  key={allergen}
                  type="button"
                  onClick={() => toggleAllergen(allergen)}
                  aria-pressed={active}
                  className={`rounded-md border px-2.5 py-1 text-xs capitalize transition ${
                    active
                      ? "border-[#12352B] bg-[#12352B] font-medium text-[#FAF9F6]"
                      : "border-[#E3E1DB] bg-[#FAF9F6] text-[#161A18] hover:border-[#12352B]"
                  }`}
                >
                  {allergen}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#E3E1DB]">
          {filteredItems.length === 0 ? (
            <div className="py-8">
              <h2 className="font-display text-lg font-medium text-[#161A18]">No dishes match these filters</h2>
              <p className="mt-1 text-sm text-[#565E5A]">Try a different category or clear the allergens you selected.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setExcludedAllergens([]);
                }}
                className="mt-3 text-sm font-medium text-[#12352B] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12352B]"
              >
                Clear filters
              </button>
            </div>
          ) : null}
          {filteredItems.map((item) => (
            <article key={item.id} className="py-5 first:pt-1">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-medium text-[#161A18]">
                    {item.name}
                  </h2>
                  <p className="text-xs italic text-[#565E5A]">
                    {item.indonesianSubtitle}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-[#161A18]">
                  {formatIdr(item.priceIdr)}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#565E5A]">
                {item.description}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#565E5A]">
                  {item.dietary.slice(0, 3).join(", ")}. {item.allergens.length > 0
                    ? `Contains ${item.allergens.join(", ")}.`
                    : "Free of top-8 allergens."}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    askPanel(
                      `Is "${item.name}" available at Kemang and what allergens does it contain?`
                    )
                  }
                  className="font-medium text-[#12352B] hover:underline"
                >
                  Ask about this dish
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <aside className="lg:sticky lg:top-24">
        <div className="sm:p-1">
          <h2 className="font-display mb-3 text-lg font-medium text-[#161A18]">
            Allergen and menu assistant
          </h2>
          <AiChatInline
            mcp="/api/mcp"
            system={NUSANTARENZ_SYSTEM_PROMPT}
            title="Menu and allergen helper"
            intro="Ask about peanut-free, vegan, or dairy-free dishes, or compare prices across branches."
            placeholder="Ask about dishes or allergens"
            guards={{ visibleTools: [] }}
            suggestions={[
              "Show all vegan dishes under Rp 120.000",
              "Which coffee drinks are dairy-free?",
              "What dishes have no shellfish and no peanuts?",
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
      </aside>
    </div>
  );
}

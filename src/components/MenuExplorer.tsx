"use client";

import { useMemo, useState } from "react";
import { AiChatInline } from "@tensorpass/aiconnect-react";
import { formatIdr, MENU_ITEMS, type MenuCategory, type MenuItem } from "@/lib/restaurant";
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

const CHAPTER_LABELS: Record<MenuCategory, string> = {
  mains: "Mains from the kitchen",
  shareables: "For the table",
  coffee: "Coffee and botanical tonics",
  desserts: "Sweets",
};

const ALLERGEN_FILTERS = ["peanuts", "shellfish", "dairy", "gluten", "soy"];

function DishRow({
  item,
  onAsk,
}: {
  item: MenuItem;
  onAsk: (item: MenuItem) => void;
}) {
  return (
    <article className="py-5">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-medium text-[#141210]">
            {item.name}
          </h3>
          <p className="text-xs italic text-[#5C5852]">{item.indonesianSubtitle}</p>
        </div>
        <span className="shrink-0 text-sm font-medium tabular-nums text-[#141210]">
          {formatIdr(item.priceIdr)}
        </span>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">{item.description}</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#5C5852]">
          {item.dietary.slice(0, 3).join(", ")}.{" "}
          {item.allergens.length > 0
            ? `Contains ${item.allergens.join(", ")}.`
            : "Free of top-8 allergens."}
        </span>
        <button
          type="button"
          onClick={() => onAsk(item)}
          className="font-medium text-[#1D2D44] underline underline-offset-4 hover:text-[#141210]"
        >
          Ask about this dish
        </button>
      </div>
    </article>
  );
}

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

  const handleAskDish = (item: MenuItem) => {
    askPanel(`Is "${item.name}" available at Kemang and what allergens does it contain?`);
  };

  const groupedChapters = useMemo(() => {
    const order: MenuCategory[] = ["mains", "shareables", "coffee", "desserts"];
    return order
      .map((cat) => ({
        category: cat,
        title: CHAPTER_LABELS[cat],
        items: filteredItems.filter((item) => item.category === cat),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems]);

  return (
    <div className="grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-start">
      <div>
        <div className="mb-8 space-y-4 border-b border-[#DDDAD2] pb-5">
          <div className="flex flex-wrap gap-6">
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
                      ? "border-[#141210] font-medium text-[#141210]"
                      : "border-transparent text-[#5C5852] hover:text-[#141210]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#5C5852]">Exclude:</span>
            {ALLERGEN_FILTERS.map((allergen) => {
              const active = excludedAllergens.includes(allergen);
              return (
                <button
                  key={allergen}
                  type="button"
                  onClick={() => toggleAllergen(allergen)}
                  aria-pressed={active}
                  className={`rounded-sm border px-2.5 py-1 text-xs capitalize transition ${
                    active
                      ? "border-[#1D2D44] bg-[#1D2D44] font-medium text-white"
                      : "border-[#DDDAD2] bg-white text-[#141210] hover:border-[#141210]"
                  }`}
                >
                  {allergen}
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="border-b border-[#DDDAD2] py-8">
            <h2 className="font-display text-2xl font-normal text-[#141210]">
              No dishes match these filters
            </h2>
            <p className="mt-1 text-sm text-[#5C5852]">
              Try a different category or clear the allergens you selected.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setExcludedAllergens([]);
              }}
              className="mt-3 text-sm font-medium text-[#1D2D44] underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        ) : category === "all" ? (
          <div className="space-y-10">
            {groupedChapters.map((chapter) => (
              <section key={chapter.category} className="space-y-1">
                <h2 className="font-display border-b border-[#141210] pb-2 text-2xl font-normal text-[#141210]">
                  {chapter.title}
                </h2>
                <div className="divide-y divide-[#DDDAD2]">
                  {chapter.items.map((item) => (
                    <DishRow key={item.id} item={item} onAsk={handleAskDish} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-[#DDDAD2]">
            {filteredItems.map((item) => (
              <DishRow key={item.id} item={item} onAsk={handleAskDish} />
            ))}
          </div>
        )}
      </div>

      <aside className="lg:sticky lg:top-24">
        <div className="border border-[#DDDAD2] bg-[#F3F1EC] p-5">
          <h2 className="font-display mb-3 text-2xl font-normal text-[#141210]">
            Menu and allergen desk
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

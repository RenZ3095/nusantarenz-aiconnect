"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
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
    <motion.article
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      className="py-5"
    >
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-normal text-[#11100E]">
            {item.name}
          </h3>
          <p className="text-xs italic text-[#57524A]">{item.indonesianSubtitle}</p>
        </div>
        <span className="shrink-0 text-sm font-medium tabular-nums text-[#11100E]">
          {formatIdr(item.priceIdr)}
        </span>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[#57524A]">{item.description}</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#57524A]">
          {item.dietary.slice(0, 3).join(", ")}.{" "}
          {item.allergens.length > 0
            ? `Contains ${item.allergens.join(", ")}.`
            : "Free of top-8 allergens."}
        </span>
        <button
          type="button"
          onClick={() => onAsk(item)}
          className="font-medium text-[#C23B22] underline underline-offset-4 hover:text-[#11100E]"
        >
          Ask about this dish
        </button>
      </div>
    </motion.article>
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
        <div className="mb-8 space-y-4 border-b border-[#11100E] pb-5">
          <div className="flex flex-wrap gap-6">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={active}
                  className={`relative pb-2 text-sm transition ${
                    active ? "font-medium text-[#11100E]" : "text-[#57524A] hover:text-[#11100E]"
                  }`}
                >
                  {cat.label}
                  {active ? (
                    <motion.span
                      layoutId="menu-cat-line"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C23B22]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#57524A]">Exclude:</span>
            {ALLERGEN_FILTERS.map((allergen) => {
              const active = excludedAllergens.includes(allergen);
              return (
                <button
                  key={allergen}
                  type="button"
                  onClick={() => toggleAllergen(allergen)}
                  aria-pressed={active}
                  className={`border px-2.5 py-1 text-xs capitalize transition ${
                    active
                      ? "border-[#C23B22] bg-[#C23B22] font-medium text-[#F4F0E6] line-through"
                      : "border-[#11100E] bg-[#F4F0E6] text-[#11100E] hover:bg-[#11100E] hover:text-[#F4F0E6]"
                  }`}
                >
                  {allergen}
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="border-b border-[#CFC7B8] py-8">
            <h2 className="font-display text-2xl font-normal text-[#11100E]">
              No dishes match these filters
            </h2>
            <p className="mt-1 text-sm text-[#57524A]">
              Try a different category or clear the allergens you selected.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setExcludedAllergens([]);
              }}
              className="mt-3 text-sm font-medium text-[#C23B22] underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        ) : category === "all" ? (
          <div className="space-y-10">
            {groupedChapters.map((chapter) => (
              <section key={chapter.category} className="space-y-1">
                <h2 className="font-display border-b border-[#11100E] pb-2 text-3xl font-normal text-[#11100E]">
                  {chapter.title}
                </h2>
                <div className="divide-y divide-[#CFC7B8]">
                  {chapter.items.map((item) => (
                    <DishRow key={item.id} item={item} onAsk={handleAskDish} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-[#CFC7B8]">
            {filteredItems.map((item) => (
              <DishRow key={item.id} item={item} onAsk={handleAskDish} />
            ))}
          </div>
        )}
      </div>

      <aside className="lg:sticky lg:top-24">
        <div className="border border-[#11100E] bg-[#F4F0E6] p-5">
          <h2 className="font-display mb-3 text-2xl font-normal text-[#11100E]">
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

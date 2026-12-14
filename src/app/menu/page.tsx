import { MenuExplorer } from "@/components/MenuExplorer";

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-2xl space-y-2">
        <h1 className="font-display text-3xl font-medium tracking-tight text-[#161A18] sm:text-4xl">
          Menu and allergens
        </h1>
        <p className="text-sm leading-relaxed text-[#565E5A] sm:text-base">
          Filter dishes by category or hide specific allergens, or ask the assistant on the right to
          build a meal tailored to your table.
        </p>
      </header>

      <MenuExplorer />
    </div>
  );
}

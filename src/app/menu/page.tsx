import { MenuExplorer } from "@/components/MenuExplorer";

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-2xl space-y-3">
        <h1 className="font-display text-5xl font-normal tracking-tight text-[#11100E] sm:text-6xl">
          Menu
        </h1>
        <p className="text-sm leading-relaxed text-[#57524A] sm:text-base">
          Filter dishes by chapter or exclude specific allergens, or ask the desk on the right to
          plan a meal for your table.
        </p>
      </header>

      <MenuExplorer />
    </div>
  );
}

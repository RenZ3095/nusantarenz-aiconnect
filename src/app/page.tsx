import Link from "next/link";
import Image from "next/image";
import { formatIdr, LOCATIONS, MENU_ITEMS } from "@/lib/restaurant";
import { HomeSearchBar } from "@/components/HomeSearchBar";

export default function HomePage() {
  const featuredDishes = MENU_ITEMS.filter((item) => item.signature).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-6 sm:py-14">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="space-y-5">
          <h1 className="font-display text-4xl font-medium leading-[1.12] tracking-tight text-[#161A18] sm:text-5xl">
            Indonesian dining across three Jakarta houses.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[#565E5A]">
            Nusantarenz serves slow-braised archipelago recipes and single-origin coffee in
            Kemang, BSD Breeze, and Menteng. Check ingredients, find a table, or ask our dining
            concierge for help.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/menu"
              className="rounded-lg bg-[#12352B] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#0C261F]"
            >
              Explore menu
            </Link>
            <Link
              href="/locations"
              className="rounded-lg border border-[#E3E1DB] bg-[#FAF9F6] px-5 py-2.5 text-sm font-medium text-[#161A18] transition hover:border-[#12352B] hover:text-[#12352B]"
            >
              Find a table
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#E3E1DB] bg-[#F2F0EA]">
          <Image
            src="/images/nusantarenz-hero.jpg"
            alt="Slow-braised beef rendang, pandan rice, green sambal, and iced palm sugar coffee on a teakwood table at Nusantarenz"
            width={1344}
            height={756}
            priority
            sizes="(max-width: 1024px) 100vw, 576px"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      </section>

      <HomeSearchBar />

      <section className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-medium text-[#161A18] sm:text-3xl">
            Signature plates and coffee
          </h2>
          <Link
            href="/menu"
            className="text-sm font-medium text-[#12352B] hover:underline"
          >
            View all 12 items and allergen filters
          </Link>
        </div>

        <div className="grid gap-x-12 gap-y-2 md:grid-cols-2">
          {featuredDishes.map((dish) => (
            <article
              key={dish.id}
              className="border-b border-[#E3E1DB] py-5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-[#161A18]">
                    {dish.name}
                  </h3>
                  <p className="text-xs italic text-[#565E5A]">
                    {dish.indonesianSubtitle}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-[#161A18]">
                  {formatIdr(dish.priceIdr)}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#565E5A]">
                {dish.description}
              </p>
              <p className="mt-2.5 text-xs text-[#565E5A]">
                {dish.allergens.length > 0
                  ? `Contains ${dish.allergens.join(", ")}`
                  : "Free of top-8 allergens"}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-medium text-[#161A18] sm:text-3xl">
            Three Greater Jakarta dining houses
          </h2>
          <Link
            href="/locations"
            className="text-sm font-medium text-[#12352B] hover:underline"
          >
            Check table availability
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="space-y-2 border-t-2 border-[#12352B]/25 pt-4"
            >
              <p className="text-xs font-medium text-[#12352B]">{loc.city}</p>
              <h3 className="font-display text-xl font-medium text-[#161A18]">
                {loc.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#565E5A]">{loc.vibe}</p>
              <p className="pt-1 text-xs font-medium text-[#161A18]">{loc.address}</p>
              <p className="text-xs text-[#565E5A]">{loc.hours}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

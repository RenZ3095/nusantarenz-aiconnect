import Link from "next/link";
import Image from "next/image";
import { formatIdr, LOCATIONS, MENU_ITEMS } from "@/lib/restaurant";
import { HomeSearchBar } from "@/components/HomeSearchBar";

export default function HomePage() {
  const featuredIds = [
    "rendang-short-rib",
    "ayam-taliwang-bakar",
    "nasi-campur-nusantarenz",
    "gado-gado-menteng",
    "kopi-susu-gula-aren",
    "klepon-tres-leches",
  ];
  const featuredDishes = featuredIds
    .map((id) => MENU_ITEMS.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div>
      {/* Full-Bleed Cinematic Hero */}
      <section className="relative flex min-h-[76vh] items-end overflow-hidden bg-[#141210]">
        <Image
          src="/images/nusantarenz-hero.jpg"
          alt="Slow-braised beef rendang, pandan rice, green sambal, and iced palm sugar coffee on a teakwood table at Nusantarenz"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/35 to-[#141210]/20"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
          <h1 className="font-display text-5xl font-normal leading-[1.03] tracking-[-0.02em] text-white sm:text-7xl">
            Indonesian cooking over ember, three houses in Jakarta.
          </h1>

          <div className="space-y-5 lg:pb-2">
            <p className="text-sm leading-relaxed text-[#E6E2DA] sm:text-base">
              Kemang, BSD Breeze, and Menteng. Open daily from 10:00 WIB for slow-braised plates and
              single-origin coffee.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/menu"
                className="rounded-sm bg-white px-5 py-2.5 text-sm font-medium text-[#141210] transition hover:bg-[#F3F1EC]"
              >
                Explore the menu
              </Link>
              <Link
                href="/locations"
                className="text-sm font-medium text-white underline underline-offset-4 hover:text-[#E6E2DA]"
              >
                Find a table
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dining Concierge Band */}
      <HomeSearchBar />

      {/* Kitchen & Coffee Monograph */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[5fr_7fr] lg:items-start">
          <figure className="space-y-3">
            <div className="overflow-hidden border border-[#DDDAD2] bg-[#F3F1EC]">
              <Image
                src="/images/coffee-pour.jpg"
                alt="Single-origin V60 pour-over coffee beside pandan klepon cake on volcanic stone"
                width={960}
                height={1200}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="text-xs italic text-[#5C5852]">
              Aceh Gayo pour-over and pandan klepon cake at the morning counter.
            </figcaption>
          </figure>

          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#141210] pb-3">
              <h2 className="font-display text-3xl font-normal tracking-tight text-[#141210] sm:text-4xl">
                From the kitchen and coffee bar
              </h2>
              <Link
                href="/menu"
                className="text-sm font-medium text-[#1D2D44] underline underline-offset-4 hover:text-[#141210]"
              >
                All twelve dishes
              </Link>
            </div>

            <div className="divide-y divide-[#DDDAD2]">
              {featuredDishes.map((dish) => (
                <article key={dish.id} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#141210]">
                        {dish.name}
                      </h3>
                      <p className="text-xs italic text-[#5C5852]">
                        {dish.indonesianSubtitle}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-medium tabular-nums text-[#141210]">
                      {formatIdr(dish.priceIdr)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                    {dish.description}
                  </p>
                  <p className="mt-2 text-xs text-[#5C5852]">
                    {dish.allergens.length > 0
                      ? `Contains ${dish.allergens.join(", ")}.`
                      : "Free of top-8 allergens."}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Three Houses Architectural Band */}
      <section className="bg-[#141210] py-20 text-white">
        <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl font-normal tracking-tight text-white sm:text-4xl">
              Three houses in Greater Jakarta
            </h2>
            <Link
              href="/locations"
              className="text-sm font-medium text-white underline underline-offset-4 hover:text-[#E6E2DA]"
            >
              Check table availability
            </Link>
          </div>

          <div className="overflow-hidden border border-white/15 bg-[#1D1A17]">
            <Image
              src="/images/courtyard-house.jpg"
              alt="Teakwood dining pavilion with woven rattan chairs and warm pendant lamps at Nusantarenz"
              width={1344}
              height={756}
              sizes="(max-width: 1280px) 100vw, 1216px"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {LOCATIONS.map((loc) => (
              <div key={loc.id} className="space-y-2 border-t border-white/15 pt-5">
                <p className="text-xs text-[#A8A39A]">{loc.city}</p>
                <h3 className="font-display text-2xl font-normal text-white">{loc.name}</h3>
                <p className="text-sm leading-relaxed text-[#D0CBC2]">{loc.vibe}</p>
                <p className="pt-1 text-xs text-white">{loc.address}</p>
                <p className="text-xs text-[#A8A39A]">{loc.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

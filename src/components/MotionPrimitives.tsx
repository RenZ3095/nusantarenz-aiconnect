"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { formatIdr, LOCATIONS, MENU_ITEMS, type MenuItem } from "@/lib/restaurant";
import { useNusantarenzAi } from "@/components/AiConnectShell";

const EASE_OUT_EXPO: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function PaperGrainOverlay() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.035] mix-blend-multiply"
    >
      <filter id="nrz-paper-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#nrz-paper-grain)" />
    </svg>
  );
}

export function LiveJakartaClock() {
  const [timeLabel, setTimeLabel] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setTimeLabel(`${formatted} WIB`);
    };
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 text-xs text-[#57524A] tabular-nums">
      <span className="h-1.5 w-1.5 rounded-full bg-[#C23B22]" aria-hidden="true" />
      <span>{timeLabel ? `Jakarta · ${timeLabel}` : "Jakarta · WIB"}</span>
    </span>
  );
}

export function SplitLineReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%", opacity: 0.2 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function CurtainParallaxImage({
  src,
  alt,
  sizes,
  priority = false,
  aspectClass = "aspect-[16/10]",
  className = "",
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  sizes: string;
  priority?: boolean;
  aspectClass?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden border border-[#11100E] bg-[#DFD8C8] ${aspectClass} ${className}`}
    >
      <motion.div
        style={{ y }}
        initial={{ scale: 1.06 }}
        animate={priority ? { scale: 1 } : undefined}
        whileInView={priority ? undefined : { scale: 1 }}
        viewport={priority ? undefined : { once: true, amount: "some" }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        className="relative h-full w-full scale-[1.06]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

export function HeroInteractiveMasthead() {
  const { askPanel } = useNusantarenzAi();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeHouse = LOCATIONS[selectedIndex] ?? LOCATIONS[0];

  return (
    <section className="border-b border-[#11100E] bg-[#EAE4D7]">
      <div className="mx-auto max-w-7xl px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20">
        {/* Monumental Edge-to-Edge Masthead */}
        <div className="border-b border-[#11100E] pb-6 sm:pb-8">
          <h1
            className="font-display font-normal leading-[0.88] tracking-[-0.04em] text-[#11100E]"
            style={{ fontSize: "clamp(3.6rem, 11.2vw, 9.2rem)" }}
          >
            <SplitLineReveal delay={0.04}>Nusantarenz</SplitLineReveal>
          </h1>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 text-xs text-[#57524A] sm:text-sm">
            <span>Indonesian cooking over ember &amp; single-origin archipelago coffee</span>
            <span className="tabular-nums">Three dining houses · Open daily from 10:00 WIB</span>
          </div>
        </div>

        {/* Asymmetric Print Stage */}
        <div className="mt-8 grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-start">
          <div className="flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="font-display text-3xl leading-[1.12] tracking-[-0.015em] text-[#11100E] sm:text-4xl">
                Slow-braised regional plates, charcoal sambal, and pour-over coffee across Jakarta.
              </p>
              <p className="text-sm leading-relaxed text-[#57524A]">
                Select a house below to inspect hours and seating, or open the dining concierge to
                filter dishes by allergens and confirm a table.
              </p>
            </div>

            {/* Interactive 3-House Selector */}
            <div className="border-t border-[#11100E] pt-5">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select dining house">
                {LOCATIONS.map((loc, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedIndex(idx)}
                      className={`relative px-3.5 py-2 text-xs font-medium transition-colors ${
                        active ? "text-[#F4F0E6]" : "text-[#11100E] hover:bg-[#DFD8C8]/70"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="hero-house-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-[#11100E]"
                        />
                      ) : null}
                      <span className="relative z-10">{loc.neighborhood}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHouse.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 space-y-1.5 border border-[#CFC7B8] bg-[#F4F0E6] p-4 text-xs"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#11100E]">{activeHouse.name}</span>
                    <span className="text-[#57524A] tabular-nums">{activeHouse.hours}</span>
                  </div>
                  <p className="text-[#57524A]">{activeHouse.address}</p>
                  <p className="text-[#57524A]">
                    {activeHouse.seatingCapacity} seats · {activeHouse.popularFor.join(", ")}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() =>
                  askPanel(
                    `Check available tables at ${activeHouse.name} for 4 guests tonight.`
                  )
                }
                className="bg-[#C23B22] px-6 py-3 text-sm font-medium text-[#F4F0E6] transition-colors hover:bg-[#A6301B]"
              >
                Reserve at {activeHouse.neighborhood}
              </button>
              <Link
                href="/menu"
                className="text-sm font-medium text-[#11100E] underline underline-offset-4 hover:text-[#C23B22]"
              >
                Explore full menu
              </Link>
            </div>
          </div>

          {/* Unobstructed Framed Photograph */}
          <figure className="space-y-3">
            <CurtainParallaxImage
              src="/images/nusantarenz-hero.jpg"
              alt="Slow-braised beef rendang, pandan rice, green sambal, and iced palm sugar coffee on a teakwood table at Nusantarenz"
              width={1344}
              height={756}
              priority
              sizes="(max-width: 1024px) 100vw, 720px"
              aspectClass="aspect-[16/10]"
            />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#57524A]">
              <span className="italic">
                Fig. 01 — Slow-braised short rib rendang, pandan rice &amp; aren iced latte
              </span>
              <span className="tabular-nums">Kemang Courtyard</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "KEMANG RAYA",
  "8-HOUR BEEF RENDANG",
  "ACEH GAYO V60",
  "BSD BREEZE",
  "PANDAN KLEPON",
  "MENTENG 1930",
  "CHARCOAL TALIWANG",
  "100% HALAL CERTIFIED",
];

export function IngredientMarquee() {
  return (
    <div
      className="overflow-hidden border-b border-[#11100E] bg-[#11100E] py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#EAE4D7]"
      aria-hidden="true"
    >
      <div className="nrz-marquee-track">
        {[0, 1].map((loopIdx) => (
          <div key={loopIdx} className="flex shrink-0 items-center gap-8 pr-8">
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${loopIdx}-${item}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="h-1 w-1 bg-[#C23B22]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const LEDGER_IDS = [
  "rendang-short-rib",
  "ayam-taliwang-bakar",
  "nasi-campur-nusantarenz",
  "gado-gado-menteng",
  "kopi-susu-gula-aren",
  "klepon-tres-leches",
];

export function InteractiveKitchenLedger() {
  const { askPanel } = useNusantarenzAi();
  const dishes = LEDGER_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter(
    (item): item is MenuItem => Boolean(item)
  );
  const [activeId, setActiveId] = useState<string>(dishes[0]?.id ?? "rendang-short-rib");
  const activeDish = dishes.find((d) => d.id === activeId) ?? dishes[0];

  return (
    <section className="border-b border-[#11100E] bg-[#11100E] py-20 text-[#EAE4D7]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-white/15 pb-4">
          <h2 className="font-display text-3xl font-normal tracking-tight text-white sm:text-5xl">
            From the kitchen and coffee bar
          </h2>
          <Link
            href="/menu"
            className="text-sm font-medium text-[#EAE4D7] underline underline-offset-4 hover:text-white"
          >
            All twelve dishes &amp; allergen filters
          </Link>
        </div>

        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:items-start">
          {/* Interactive Dish Index */}
          <div className="divide-y divide-white/15 border-b border-white/15">
            {dishes.map((dish, idx) => {
              const isSelected = dish.id === activeDish.id;
              return (
                <motion.button
                  key={dish.id}
                  type="button"
                  onMouseEnter={() => setActiveId(dish.id)}
                  onFocus={() => setActiveId(dish.id)}
                  onClick={() => setActiveId(dish.id)}
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="group relative flex w-full items-baseline justify-between gap-4 py-5 text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`text-xs tabular-nums transition-colors ${
                        isSelected ? "text-[#C23B22]" : "text-[#8C867B]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-normal text-white sm:text-3xl">
                        {dish.name}
                      </h3>
                      <p className="mt-0.5 text-xs italic text-[#A8A296]">
                        {dish.indonesianSubtitle}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-medium tabular-nums text-[#EAE4D7]">
                    {formatIdr(dish.priceIdr)}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Sticky Specimen Plate */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <CurtainParallaxImage
              src="/images/coffee-pour.jpg"
              alt="Single-origin V60 pour-over coffee beside pandan klepon cake on volcanic stone"
              width={960}
              height={1200}
              sizes="(max-width: 1024px) 100vw, 480px"
              aspectClass="aspect-[3/4]"
              className="border-white/20"
            />

            <motion.div
              key={activeDish.id}
              initial={{ opacity: 0.75, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
              className="space-y-3 border border-white/15 bg-[#1B1916] p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-2xl text-white">{activeDish.name}</span>
                <span className="shrink-0 text-xs tabular-nums text-[#C23B22]">
                  {activeDish.prepMinutes} min
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#CFC9BE]">
                {activeDish.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs">
                <span className="text-[#A8A296]">
                  {activeDish.allergens.length > 0
                    ? `Contains ${activeDish.allergens.join(", ")}`
                    : "Free of top-8 allergens"}
                  {" · "}
                  Spice: {activeDish.spiceLevel}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    askPanel(
                      `Is "${activeDish.name}" available at Kemang and what allergens does it contain?`
                    )
                  }
                  className="font-medium text-[#EAE4D7] underline underline-offset-4 hover:text-[#C23B22]"
                >
                  Ask concierge
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InteractiveHousesStage() {
  const { askPanel } = useNusantarenzAi();
  const [activeIdx, setActiveIdx] = useState(0);
  const house = LOCATIONS[activeIdx] ?? LOCATIONS[0];

  return (
    <section className="bg-[#EAE4D7] py-20 text-[#11100E]">
      <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#11100E] pb-4">
          <h2 className="font-display text-3xl font-normal tracking-tight sm:text-5xl">
            Three houses in Greater Jakarta
          </h2>
          <Link
            href="/locations"
            className="text-sm font-medium text-[#11100E] underline underline-offset-4 hover:text-[#C23B22]"
          >
            Full directory &amp; seating
          </Link>
        </div>

        <CurtainParallaxImage
          src="/images/courtyard-house.jpg"
          alt="Teakwood dining pavilion with woven rattan chairs and warm pendant lamps at Nusantarenz"
          width={1344}
          height={756}
          sizes="(max-width: 1280px) 100vw, 1216px"
          aspectClass="aspect-[21/9]"
        />

        {/* Numbered Dossier Tabs */}
        <div className="grid gap-8 border-t border-[#11100E] pt-6 lg:grid-cols-[4fr_8fr]">
          <div className="flex flex-col divide-y divide-[#CFC7B8] border-b border-[#CFC7B8]">
            {LOCATIONS.map((loc, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="relative flex items-baseline justify-between gap-4 py-4 text-left"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`text-xs tabular-nums ${
                        active ? "font-semibold text-[#C23B22]" : "text-[#57524A]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-2xl ${
                        active ? "text-[#11100E]" : "text-[#57524A]"
                      }`}
                    >
                      {loc.neighborhood}
                    </span>
                  </div>
                  <span className="text-xs text-[#57524A]">{loc.city}</span>
                  {active ? (
                    <motion.span
                      layoutId="house-tab-line"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#11100E]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={house.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="flex flex-col justify-between space-y-6 border border-[#11100E] bg-[#F4F0E6] p-6 sm:p-8"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-3xl text-[#11100E]">{house.name}</h3>
                  <span className="text-xs text-[#57524A] tabular-nums">{house.hours}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#57524A]">{house.vibe}</p>
                <p className="text-xs font-medium text-[#11100E]">{house.address}</p>
                <p className="text-xs text-[#57524A]">
                  {house.seatingCapacity} seats · {house.features.join(", ")}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-[#CFC7B8] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    askPanel(`Check available tables at ${house.name} for 4 guests tonight.`)
                  }
                  className="bg-[#11100E] px-5 py-2.5 text-sm font-medium text-[#EAE4D7] transition-colors hover:bg-[#C23B22]"
                >
                  Check tables at {house.neighborhood}
                </button>
                <span className="text-xs text-[#57524A] tabular-nums">{house.phone}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { LocationCards } from "@/components/LocationCards";

export default function LocationsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-2xl space-y-3">
        <h1 className="font-display text-4xl font-normal tracking-tight text-[#141210] sm:text-5xl">
          Three houses
        </h1>
        <p className="text-sm leading-relaxed text-[#5C5852] sm:text-base">
          Kemang, BSD Breeze, and Menteng. Select Check tables on any house to view open seating
          slots and confirm a simulated reservation.
        </p>
      </header>

      <div className="overflow-hidden border border-[#DDDAD2] bg-[#F3F1EC]">
        <Image
          src="/images/courtyard-house.jpg"
          alt="Teakwood dining pavilion and tropical courtyard at Nusantarenz"
          width={1344}
          height={756}
          sizes="(max-width: 1280px) 100vw, 1216px"
          className="aspect-[21/9] w-full object-cover"
        />
      </div>

      <LocationCards />
    </div>
  );
}

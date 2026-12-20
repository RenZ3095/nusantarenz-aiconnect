import { LocationCards } from "@/components/LocationCards";
import { CurtainParallaxImage } from "@/components/MotionPrimitives";

export default function LocationsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-2xl space-y-3">
        <h1 className="font-display text-5xl font-normal tracking-tight text-[#11100E] sm:text-6xl">
          Three houses
        </h1>
        <p className="text-sm leading-relaxed text-[#57524A] sm:text-base">
          Kemang, BSD Breeze, and Menteng. Select Check tables on any house to view open seating
          slots and confirm a simulated reservation.
        </p>
      </header>

      <CurtainParallaxImage
        src="/images/courtyard-house.jpg"
        alt="Teakwood dining pavilion and tropical courtyard at Nusantarenz"
        width={1344}
        height={756}
        sizes="(max-width: 1280px) 100vw, 1216px"
        aspectClass="aspect-[21/9]"
      />

      <LocationCards />
    </div>
  );
}

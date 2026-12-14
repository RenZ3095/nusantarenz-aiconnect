import { LocationCards } from "@/components/LocationCards";

export default function LocationsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-2xl space-y-2">
        <h1 className="font-display text-3xl font-medium tracking-tight text-[#161A18] sm:text-4xl">
          Locations and tables
        </h1>
        <p className="text-sm leading-relaxed text-[#565E5A] sm:text-base">
          Three dining houses across Greater Jakarta. Choose Check tables to see sample seating
          times and try a simulated reservation.
        </p>
      </header>

      <LocationCards />
    </div>
  );
}

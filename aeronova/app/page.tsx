import { HeroScene } from "@/components/3d/hero-scene";
import { destinations, flightTicker } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden px-4 py-20 md:px-8 md:py-28">
        <HeroScene />
        <div className="mx-auto max-w-7xl">
          <h1 className="heading-font mb-4 max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
            The Sky Is Not the Limit
          </h1>
          <p className="mb-8 max-w-xl text-slate-300">
            Welcome to AeroNova, the premium booking experience designed for modern global travelers.
          </p>

          <div className="glass mx-auto max-w-4xl rounded-2xl p-5 md:p-7">
            <div className="grid gap-4 md:grid-cols-3">
              <input className="glass rounded-xl px-3 py-2 text-sm outline-none" placeholder="From (IATA)" />
              <input className="glass rounded-xl px-3 py-2 text-sm outline-none" placeholder="To (IATA)" />
              <button className="aero-glow rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold">
                Search Flights
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 py-3">
        <div className="animate-pulse overflow-hidden whitespace-nowrap px-4 text-sm text-slate-300 md:px-8">
          {flightTicker.join("  •  ")}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-14 md:grid-cols-4 md:px-8">
        {destinations.map((destination) => (
          <article key={destination} className="glass group rounded-2xl p-5 transition hover:-translate-y-1">
            <div className="mb-4 h-36 rounded-xl bg-gradient-to-br from-sky-400/20 to-blue-900/20" />
            <h3 className="heading-font text-lg">{destination}</h3>
            <p className="mt-1 text-sm text-slate-400">From $499</p>
            <button className="mt-4 rounded-lg border border-sky-400/50 px-3 py-1.5 text-sm">Explore</button>
          </article>
        ))}
      </section>
    </div>
  );
}

import { sampleFlights } from "@/lib/mock-data";

export default function FlightsSearchPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-[280px_1fr] md:px-8">
      <aside className="glass h-fit rounded-2xl p-5">
        <h2 className="heading-font mb-4 text-lg">Filters</h2>
        <div className="space-y-3 text-sm text-slate-300">
          <p>Price range</p>
          <p>Stops</p>
          <p>Departure time</p>
          <p>Duration</p>
          <p>Class</p>
        </div>
      </aside>
      <div className="space-y-4">
        {sampleFlights.map((flight) => (
          <article key={flight.id} className="glass rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="heading-font text-lg">
                  {flight.from} {"->"} {flight.to}
                </p>
                <p className="text-sm text-slate-400">
                  {flight.departure} - {flight.arrival} | {flight.duration} | {flight.stops}
                </p>
              </div>
              <div className="text-right">
                <p className="heading-font text-xl text-amber-400">${flight.price}</p>
                <button className="mt-2 rounded-lg bg-sky-500 px-4 py-2 text-sm">Select Flight</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

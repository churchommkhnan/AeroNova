export default function HotelsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <h1 className="heading-font mb-6 text-3xl">Nearby Hotels & Accommodation</h1>
      <div className="glass mb-6 rounded-2xl p-5">
        <div className="grid gap-3 md:grid-cols-4">
          <input className="glass rounded-xl px-3 py-2 text-sm" placeholder="Destination" />
          <input className="glass rounded-xl px-3 py-2 text-sm" placeholder="Check-in" />
          <input className="glass rounded-xl px-3 py-2 text-sm" placeholder="Check-out" />
          <button className="rounded-xl bg-sky-500 px-4 py-2 text-sm">Search Hotels</button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <article key={idx} className="glass rounded-2xl p-5">
            <div className="mb-4 h-32 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900" />
            <h3 className="heading-font text-lg">AeroNova Suites</h3>
            <p className="text-sm text-slate-400">4.8 stars | 2.1 km from airport</p>
            <p className="mt-2 text-amber-400">$210 / night</p>
            <button className="mt-3 rounded-lg border border-sky-400/50 px-3 py-1.5 text-sm">Book Now</button>
          </article>
        ))}
      </div>
    </section>
  );
}

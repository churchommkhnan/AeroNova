export default function TrackerPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <h1 className="heading-font mb-6 text-3xl">Real-Time Flight Tracker</h1>
      <div className="glass mb-6 rounded-2xl p-5">
        <div className="flex flex-wrap gap-3">
          <input className="glass rounded-xl px-3 py-2 text-sm" placeholder="Flight Number (AN 204)" />
          <button className="rounded-xl bg-sky-500 px-4 py-2 text-sm">Track Flight</button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="glass min-h-80 rounded-2xl p-6">Mapbox live map placeholder</div>
        <div className="glass rounded-2xl p-6 text-sm text-slate-300">
          <p>Status: On Time</p>
          <p>Altitude: 35,000 ft</p>
          <p>Speed: 850 km/h</p>
          <p>ETA: 13:20</p>
          <p>Gate: B12</p>
        </div>
      </div>
    </section>
  );
}

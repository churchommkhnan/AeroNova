export default function SchedulePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <h1 className="heading-font mb-6 text-3xl">Flight Schedule</h1>
      <div className="glass rounded-2xl p-6">
        <p className="mb-4 text-sm text-slate-300">Month / Week toggle and route filters</p>
        <div className="grid gap-3 md:grid-cols-3">
          {["AN 204 - On Time", "AN 518 - Boarding", "AN 712 - Delayed"].map((item) => (
            <div key={item} className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

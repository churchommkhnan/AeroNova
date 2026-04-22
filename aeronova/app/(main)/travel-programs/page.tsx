const tabs = ["Packages", "Honeymoon", "Family", "Adventure", "Luxury", "Hajj & Umrah"];

export default function TravelProgramsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <h1 className="heading-font mb-6 text-3xl">Travel Programs & Tourism</h1>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button key={tab} className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm">
            {tab}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <article key={index} className="glass rounded-2xl p-5">
            <div className="mb-4 h-36 rounded-xl bg-gradient-to-br from-blue-600/20 to-sky-400/10" />
            <h3 className="heading-font text-lg">Destination Package</h3>
            <p className="text-sm text-slate-400">7 Days / 6 Nights | Flight + Hotel + Tours</p>
            <p className="mt-2 text-amber-400">$1,299 / person</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function BookingPage() {
  const steps = ["Passenger Details", "Seat Selection", "Extras & Add-ons", "Payment"];
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <h1 className="heading-font mb-6 text-3xl">Ticket Booking</h1>
      <div className="mb-8 grid gap-3 md:grid-cols-4">
        {steps.map((step, index) => (
          <div key={step} className={`rounded-xl border p-3 text-sm ${index === 0 ? "border-sky-400 bg-sky-400/10" : "border-white/10 bg-white/5"}`}>
            Step {index + 1}: {step}
          </div>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <div className="glass rounded-2xl p-6">
          <h2 className="heading-font mb-4 text-xl">Passenger Details</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <input className="glass rounded-xl px-3 py-2 text-sm" placeholder="Full Name" />
            <input className="glass rounded-xl px-3 py-2 text-sm" placeholder="Nationality" />
            <input className="glass rounded-xl px-3 py-2 text-sm" placeholder="Passport Number" />
            <input className="glass rounded-xl px-3 py-2 text-sm" placeholder="Date of Birth" />
          </div>
        </div>
        <aside className="glass rounded-2xl p-6">
          <h3 className="heading-font mb-3 text-lg">Order Summary</h3>
          <p className="text-sm text-slate-300">Flight: AN-204</p>
          <p className="text-sm text-slate-300">Class: Business</p>
          <p className="mt-4 heading-font text-xl text-amber-400">$1,248</p>
          <button className="mt-4 w-full rounded-xl bg-sky-500 px-4 py-2 text-sm">Continue to Seats</button>
        </aside>
      </div>
    </section>
  );
}

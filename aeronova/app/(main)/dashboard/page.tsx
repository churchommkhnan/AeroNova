export default function DashboardPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-[240px_1fr] md:px-8">
      <aside className="glass rounded-2xl p-5">
        <nav className="space-y-2 text-sm text-slate-300">
          {["My Bookings", "Upcoming Trips", "Past Trips", "Saved Flights", "Loyalty Points", "Profile & Documents", "Notifications", "Settings"].map((item) => (
            <p key={item}>{item}</p>
          ))}
        </nav>
      </aside>
      <div className="space-y-5">
        <div className="glass rounded-2xl p-6">
          <h1 className="heading-font mb-2 text-2xl">AeroNova Miles</h1>
          <p className="text-sm text-slate-300">Balance: 48,200 miles | Tier: Gold</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <h2 className="heading-font mb-2 text-xl">Upcoming Booking</h2>
          <p className="text-sm text-slate-300">AN-204 | Cairo to Dubai | Departs in 18h 42m</p>
        </div>
      </div>
    </section>
  );
}

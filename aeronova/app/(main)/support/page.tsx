export default function SupportPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <h1 className="heading-font mb-6 text-3xl">Contact & Support</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <h2 className="heading-font mb-3 text-xl">Contact Form</h2>
          <div className="space-y-3">
            <input className="glass w-full rounded-xl px-3 py-2 text-sm" placeholder="Name" />
            <input className="glass w-full rounded-xl px-3 py-2 text-sm" placeholder="Email" />
            <textarea className="glass h-28 w-full rounded-xl px-3 py-2 text-sm" placeholder="How can we help?" />
            <button className="rounded-xl bg-sky-500 px-4 py-2 text-sm">Submit Request</button>
          </div>
        </div>
        <div className="glass rounded-2xl p-6">
          <h2 className="heading-font mb-3 text-xl">FAQ</h2>
          <p className="mb-2 text-sm text-slate-300">How can I modify my booking?</p>
          <p className="mb-2 text-sm text-slate-300">Can I upgrade with miles?</p>
          <p className="text-sm text-slate-300">How do I request a refund?</p>
        </div>
      </div>
    </section>
  );
}

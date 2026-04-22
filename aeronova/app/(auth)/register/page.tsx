import Link from "next/link";

export default function RegisterPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="glass w-full max-w-md rounded-2xl p-7">
        <h1 className="heading-font mb-5 text-3xl">Create Account</h1>
        <div className="space-y-3">
          <input className="glass w-full rounded-xl px-3 py-2 text-sm" placeholder="Full Name" />
          <input className="glass w-full rounded-xl px-3 py-2 text-sm" placeholder="Email" />
          <input className="glass w-full rounded-xl px-3 py-2 text-sm" type="password" placeholder="Password" />
          <button className="aero-glow w-full rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold">Register</button>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          Already have an account? <Link href="/login" className="text-sky-300">Login</Link>
        </p>
      </div>
    </section>
  );
}

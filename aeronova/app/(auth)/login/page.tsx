import Link from "next/link";

export default function LoginPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="glass w-full max-w-md rounded-2xl p-7">
        <h1 className="heading-font mb-5 text-3xl">Welcome Back</h1>
        <div className="space-y-3">
          <input className="glass w-full rounded-xl px-3 py-2 text-sm" placeholder="Email" />
          <input className="glass w-full rounded-xl px-3 py-2 text-sm" type="password" placeholder="Password" />
          <button className="aero-glow w-full rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold">Login</button>
          <button className="w-full rounded-xl border border-white/20 px-4 py-2 text-sm">Continue with Google</button>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          No account? <Link href="/register" className="text-sky-300">Create one</Link>
        </p>
      </div>
    </section>
  );
}

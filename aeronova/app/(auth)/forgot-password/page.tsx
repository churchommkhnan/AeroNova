export default function ForgotPasswordPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="glass w-full max-w-md rounded-2xl p-7">
        <h1 className="heading-font mb-4 text-3xl">Forgot Password</h1>
        <p className="mb-4 text-sm text-slate-300">Enter your email to receive a reset link.</p>
        <input className="glass mb-3 w-full rounded-xl px-3 py-2 text-sm" placeholder="Email address" />
        <button className="w-full rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold">Send Reset Link</button>
      </div>
    </section>
  );
}

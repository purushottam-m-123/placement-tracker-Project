import { useState } from "react";
import { Link } from "react-router";

const Login = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(
      "Sign-in is unavailable because this project has no authentication backend connected."
    );
  };

  return (
    <main className="flex flex-1 items-center bg-[#f5f7fb] px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <section className="hidden lg:block">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            CAREERTRACK ACCOUNT
          </span>
          <h1 className="mt-6 max-w-xl text-5xl font-semibold leading-[1.08] tracking-tight text-slate-950">
            Welcome back.
            <span className="mt-2 block text-indigo-600">
              Pick up where you left off.
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-500">
            Keep your opportunities, interview plans, and progress together in
            one focused workspace.
          </p>
          <div className="mt-9 space-y-4">
            {[
              "Your application pipeline at a glance",
              "A clear view of upcoming interview steps",
              "One organized place for your job search",
            ].map((item, index) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  0{index + 1}
                </span>
                <span className="text-sm font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/4 sm:p-8">
          <div className="lg:hidden">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-700 text-sm font-bold text-white shadow-lg shadow-indigo-600/20">
              CT
            </span>
          </div>
          <div className="mt-5 lg:mt-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Sign in
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              Good to have you back
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Enter your details to continue to CareerTrack.
            </p>
          </div>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-700">
              Email address
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Password
              <input
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Sign in
            </button>
            {message && (
              <p
                role="alert"
                className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm leading-5 text-amber-800"
              >
                {message}
              </p>
            )}
          </form>

          <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
            New to CareerTrack?{" "}
            <Link
              to="/register"
              className="font-semibold text-indigo-700 hover:text-indigo-900"
            >
              Create an account
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Login;

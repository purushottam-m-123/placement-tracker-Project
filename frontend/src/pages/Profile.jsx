import { Link } from "react-router";

const Profile = () => (
  <main className="flex-1 bg-[#f5f7fb]">
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          Account
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Your profile
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
          Manage your account details and preferences in one place.
        </p>
      </div>

      <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="relative overflow-hidden bg-slate-950 px-6 py-8 text-white sm:px-8">
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-indigo-600/30 blur-3xl"
          />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl font-bold ring-1 ring-inset ring-white/15">
              CT
            </span>
            <div>
              <span className="inline-flex rounded-full bg-amber-300/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200 ring-1 ring-inset ring-amber-200/15">
                Account setup required
              </span>
              <h2 className="mt-2 text-xl font-semibold">No account connected</h2>
              <p className="mt-1 text-sm text-slate-300">
                Connect authentication to manage a personal profile.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <h3 className="text-base font-semibold text-slate-950">
              Profile features
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Profile information and sign-in require an authentication
              backend. This frontend does not currently have one configured,
              so it cannot display or manage a real user account.
            </p>
            <Link
              to="/login"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Go to sign in <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              What will be available?
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {[
                "Personal details and contact information",
                "Account preferences",
                "Secure sign-in and session management",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">
                    +
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  </main>
);

export default Profile;

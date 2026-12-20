import { Link } from "react-router";

const Footer = () => (
  <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-36 -top-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl"
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
            Your next opportunity starts here
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Make every application count.
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
            Keep your search focused, your interviews in view, and your next
            step within reach.
          </p>
        </div>
        <Link
          to="/applications"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Open your tracker
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr] lg:gap-8 lg:py-14">
        <div className="max-w-sm">
          <Link
            to="/"
            className="inline-flex items-center gap-3"
            aria-label="CareerTrack home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-sm font-bold text-white shadow-lg shadow-indigo-950/40">
              CT
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              Career<span className="text-indigo-300">Track</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            A calmer way to organize your job search and see your progress, one
            step at a time.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Built for your next move
          </p>
        </div>

        <nav aria-label="Product links">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
            Product
          </h3>
          <ul className="mt-4 space-y-3">
            <li>
              <Link className="footer-link" to="/">
                Dashboard
              </Link>
            </li>
            <li>
              <Link className="footer-link" to="/applications">
                Applications
              </Link>
            </li>
            <li>
              <Link className="footer-link" to="/interviews">
                Interviews
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Account links">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
            Account
          </h3>
          <ul className="mt-4 space-y-3">
            <li>
              <Link className="footer-link" to="/profile">
                Profile
              </Link>
            </li>
            <li>
              <Link className="footer-link" to="/login">
                Sign in
              </Link>
            </li>
            <li>
              <Link className="footer-link" to="/register">
                Create account
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
            Keep moving forward
          </h3>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Small, consistent steps add up. Review your pipeline and celebrate
            each milestone along the way.
          </p>
          <Link
            to="/applications"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition hover:text-white"
          >
            View applications <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} CareerTrack. All rights reserved.</p>
        <p>Designed to keep your career journey moving.</p>
      </div>
    </div>
  </footer>
);

export default Footer;

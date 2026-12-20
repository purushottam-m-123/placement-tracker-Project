import { useState } from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  // Controls whether the mobile navigation menu is visible.
  const [menuOpen, setMenuOpen] = useState(false);

  // Keep navigation details in one place so desktop and mobile menus stay in sync.
  const navLinks = [
    { name: "Dashboard", path: "/", end: true },
    { name: "Applications", path: "/applications" },
    { name: "Interviews", path: "/interviews" },
  ];

  // NavLink passes isActive so the current page can have a different style.
  const getLinkClass = ({ isActive }) =>
    `block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
    }`;

  const closeMobileMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-3"
          aria-label="CareerTrack home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-700 text-sm font-bold text-white shadow-lg shadow-indigo-600/20">
            CT
          </span>

          <span className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
            Career<span className="text-indigo-600">Track</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-2xl border border-slate-100 bg-slate-50/80 p-1 md:flex"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={getLinkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/applications"
            className="hidden rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:inline-flex"
          >
            + Add Application
          </Link>

          <Link
            to="/login"
            className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-700 md:inline-flex"
          >
            Sign in
          </Link>
          <Link
            to="/profile"
            className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-700 lg:inline-flex"
          >
            Profile
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 md:hidden"
          >
            <span className="sr-only">
              {menuOpen ? "Close navigation menu" : "Open navigation menu"}
            </span>
            {menuOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-200/80 bg-white p-4 shadow-xl shadow-slate-900/5 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `${getLinkClass({ isActive })} py-3`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <NavLink
              to="/login"
              onClick={closeMobileMenu}
              className={({ isActive }) => getLinkClass({ isActive })}
            >
              Sign in
            </NavLink>
            <NavLink
              to="/register"
              onClick={closeMobileMenu}
              className={({ isActive }) => getLinkClass({ isActive })}
            >
              Create account
            </NavLink>
            <NavLink
              to="/profile"
              onClick={closeMobileMenu}
              className={({ isActive }) => getLinkClass({ isActive })}
            >
              Profile
            </NavLink>

            <Link
              to="/applications"
              onClick={closeMobileMenu}
              className="rounded-lg bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-700 sm:hidden"
            >
              + Add Application
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;

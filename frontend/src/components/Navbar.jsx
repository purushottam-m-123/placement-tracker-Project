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
    `block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  const closeMobileMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-2"
          aria-label="CareerTrack home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">
            CT
          </span>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Career<span className="text-indigo-600">Track</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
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
            className="hidden rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 sm:inline-flex"
          >
            + Add Application
          </Link>

          {/* Placeholder profile: profile routing will be added later. */}
          <div className="hidden items-center gap-2 lg:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
              U
            </span>
            <span className="text-sm font-medium text-slate-700">Profile</span>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xl text-slate-700 hover:bg-slate-50 md:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white p-4 md:hidden"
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

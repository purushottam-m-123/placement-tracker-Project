import { NavLink } from "react-router";

const links = [
  { name: "Dashboard", path: "/", end: true },
  { name: "Applications", path: "/applications" },
  { name: "Interviews", path: "/interviews" },
];

const Sidebar = () => (
  <aside className="w-64 shrink-0 border-r border-slate-200 bg-white p-4">
    <nav aria-label="Sidebar navigation" className="space-y-2">
      {links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.end}
          className={({ isActive }) =>
            `block rounded-lg px-4 py-3 text-sm font-medium ${
              isActive
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`
          }
        >
          {link.name}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;

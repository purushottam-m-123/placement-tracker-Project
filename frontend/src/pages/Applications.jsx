import { useState } from "react";
import ApplicationTable from "../components/ApplicationTable";
import { useApplications } from "../context/ApplicationContext";

const statuses = [
  "All statuses",
  "Applied",
  "Assessment",
  "Interview",
  "Offered",
  "Rejected",
];

const Applications = () => {
  const [formOpen, setFormOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const {
    applications,
    addApplication,
    updateApplicationStatus,
    removeApplication,
    storageError,
  } = useApplications();

  const visibleApplications = applications.filter((application) => {
    const searchText =
      `${application.company} ${application.role} ${application.location}`.toLowerCase();
    const matchesSearch = searchText.includes(search.trim().toLowerCase());
    const matchesStatus =
      statusFilter === "All statuses" || application.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddApplication = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const company = String(formData.get("company") || "").trim();
    const role = String(formData.get("role") || "").trim();
    const location = String(formData.get("location") || "").trim();

    if (!company || !role) {
      setFormError("Add a company and role to save this application.");
      return;
    }

    addApplication({
      id: crypto.randomUUID(),
      initials: company.charAt(0).toUpperCase(),
      company,
      role,
      location: location || "Not specified",
      appliedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: String(formData.get("status") || "Applied"),
    });
    event.currentTarget.reset();
    setFormError("");
    setFormOpen(false);
  };

  const toggleForm = () => {
    setFormOpen((isOpen) => !isOpen);
    setFormError("");
  };

  return (
    <main className="flex-1 bg-[#f5f7fb]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {storageError && (
          <p
            role="alert"
            className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
          >
            {storageError}
          </p>
        )}

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Your pipeline
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Applications
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Keep every opportunity organized, from the first application to
              the final decision.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Tracked
              </p>
              <p className="mt-0.5 text-lg font-semibold leading-none text-slate-950">
                {applications.length}
                <span className="ml-1.5 text-xs font-medium text-slate-500">
                  total
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={toggleForm}
              aria-expanded={formOpen}
              aria-controls="application-form"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                +
              </span>
              Add application
            </button>
          </div>
        </div>

        {formOpen && (
          <section
            id="application-form"
            className="mt-7 rounded-2xl border border-indigo-100 bg-white p-5 shadow-lg shadow-indigo-950/4 sm :p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">
                  New opportunity
                </p>
                <h2 className="mt-1 text-lg font-semibold text-slate-950">
                  Add an application
                </h2>
              </div>
              <button
                type="button"
                onClick={toggleForm}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close application form"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <form
              onSubmit={handleAddApplication}
              className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {formError && (
                <p
                  role="alert"
                  className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 sm:col-span-2 lg:col-span-4"
                >
                  {formError}
                </p>
              )}
              <label className="text-sm font-medium text-slate-700">
                Company <span className="text-rose-500">*</span>
                <input
                  name="company"
                  required
                  autoComplete="organization"
                  placeholder="e.g. Northstar Labs"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Role <span className="text-rose-500">*</span>
                <input
                  name="role"
                  required
                  placeholder="e.g. Product Designer"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Location
                <input
                  name="location"
                  placeholder="City or remote"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Current stage
                <select
                  name="status"
                  defaultValue="Applied"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                >
                  {statuses.slice(1).map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>
              <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end lg:col-span-4">
                <button
                  type="button"
                  onClick={toggleForm}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 transition hover:bg-indigo-700"
                >
                  Save application
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
            <div>
              <h2 className="text-base font-semibold text-slate-950">
                All applications
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {visibleApplications.length} of {applications.length}{" "}
                {applications.length === 1 ? "opportunity" : "opportunities"}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative block">
                <span className="sr-only">Search applications</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search company or role"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 sm:w-64"
                />
              </label>
              <label>
                <span className="sr-only">Filter by application status</span>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 sm:w-44"
                >
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <ApplicationTable
            applications={visibleApplications}
            onStatusChange={updateApplicationStatus}
            onDelete={removeApplication}
            emptyMessage={
              search || statusFilter !== "All statuses"
                ? "No applications match these filters. Try changing your search."
                : "No applications yet. Add one to start building your pipeline."
            }
          />
        </section>
      </div>
    </main>
  );
};

export default Applications;

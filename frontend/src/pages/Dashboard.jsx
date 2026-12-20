import { Link } from "react-router";
import StatusBadge from "../components/StatusBadge";
import { useApplications } from "../context/ApplicationContext";

const stages = [
  { name: "Applied", bar: "bg-sky-500", text: "text-sky-700" },
  { name: "Assessment", bar: "bg-amber-500", text: "text-amber-700" },
  { name: "Interview", bar: "bg-indigo-500", text: "text-indigo-700" },
  { name: "Offered", bar: "bg-emerald-500", text: "text-emerald-700" },
  { name: "Rejected", bar: "bg-rose-500", text: "text-rose-700" },
];

const Dashboard = () => {
  const { applications } = useApplications();
  const total = applications.length;
  const countFor = (status) =>
    applications.filter((application) => application.status === status).length;
  const recentApplications = [...applications]
    .sort(
      (left, right) =>
        new Date(right.appliedDate).getTime() -
        new Date(left.appliedDate).getTime(),
    )
    .slice(0, 4);

  const stats = [
    {
      label: "Total applications",
      value: total,
      note: "Across your job search",
      tint: "bg-indigo-50 text-indigo-700",
      mark: "A",
    },
    {
      label: "Active pipeline",
      value:
        countFor("Applied") + countFor("Assessment") + countFor("Interview"),
      note: "Still moving through stages",
      tint: "bg-sky-50 text-sky-700",
      mark: "P",
    },
    {
      label: "Interviews",
      value: countFor("Interview"),
      note: "At interview stage",
      tint: "bg-violet-50 text-violet-700",
      mark: "I",
    },
    {
      label: "Offers",
      value: countFor("Offered"),
      note: "Offers in your tracker",
      tint: "bg-emerald-50 text-emerald-700",
      mark: "O",
    },
  ];

  return (
    <main className="flex-1 bg-[#f5f7fb]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <section className="relative isolate overflow-hidden rounded-[1.75rem] bg-slate-950 px-6 py-8 text-white shadow-2xl shadow-indigo-950/10 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-32 -z-10 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-48 right-1/4 -z-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"
          />
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:gap-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-indigo-100">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                YOUR CAREER SEARCH, IN FOCUS
              </span>
              <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                A clearer path to your{" "}
                <span className="text-indigo-300">next opportunity.</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                Keep every application organized, stay on top of interviews, and
                turn your next move into a plan.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/applications"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  View applications <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/interviews"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Interview schedule
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/6 p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-300">
                    Your pipeline
                  </p>
                  <p className="mt-2 text-4xl font-semibold tracking-tight text-white">
                    {total}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {total === 1
                      ? "application tracked"
                      : "applications tracked"}
                  </p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-400/15 text-sm font-bold text-indigo-200">
                  CT
                </span>
              </div>
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">
                    At interview stage
                  </span>
                  <span className="text-slate-400">
                    {total
                      ? Math.round((countFor("Interview") / total) * 100)
                      : 0}
                    %
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Applications currently at interview stage"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={
                    total
                      ? Math.round((countFor("Interview") / total) * 100)
                      : 0
                  }
                  className="h-2 overflow-hidden rounded-full bg-white/10"
                >
                  <div
                    className="h-full rounded-full bg-linear-to- r from-indigo-400 to-cyan-300 transition-[width]"
                    style={{
                      width: `${total ? (countFor("Interview") / total) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="text-slate-400">Offers received</span>
                <span className="font-semibold text-emerald-300">
                  {countFor("Offered")}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Application statistics"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-900/4"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold ${stat.tint}`}
                  aria-hidden="true"
                >
                  {stat.mark}
                </span>
              </div>
              <p className="mt-5 text-3xl font-semibold tracking-tight text-slate-950">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{stat.note}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">
                  Latest activity
                </p>
                <h2 className="mt-1 text-lg font-semibold text-slate-950">
                  Recent applications
                </h2>
              </div>
              <Link
                to="/applications"
                className="text-sm font-semibold text-indigo-700 hover:text-indigo-900"
              >
                See all <span aria-hidden="true">→</span>
              </Link>
            </div>
            {recentApplications.length ? (
              <ul className="divide-y divide-slate-100">
                {recentApplications.map((application) => (
                  <li
                    key={application.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-700">
                        {application.initials ||
                          application.company?.charAt(0) ||
                          "?"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {application.company}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {application.role} · {application.appliedDate}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={application.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-6 py-12 text-center">
                <p className="text-sm font-medium text-slate-700">
                  Your activity will show up here.
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Add your first application to get started.
                </p>
              </div>
            )}
          </article>

          <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">
                Pipeline
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-950">
                Applications by stage
              </h2>
            </div>
            <div className="mt-6 space-y-5">
              {stages.map((stage) => {
                const count = countFor(stage.name);
                const percentage = total ? (count / total) * 100 : 0;
                return (
                  <div key={stage.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-600">
                        {stage.name}
                      </span>
                      <span className={`text-sm font-semibold ${stage.text}`}>
                        {count}
                      </span>
                    </div>
                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-slate-100"
                      role="progressbar"
                      aria-label={`${stage.name} applications`}
                      aria-valuemin={0}
                      aria-valuemax={total || 1}
                      aria-valuenow={count}
                    >
                      <div
                        className={`h-full rounded-full transition-[width] ${stage.bar}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
};

export default Dashboard;

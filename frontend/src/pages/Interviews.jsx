import { Link } from "react-router";
import { useApplications } from "../context/ApplicationContext";

const Interviews = () => {
  const { applications } = useApplications();
  const interviews = applications.filter(
    (application) => application.status === "Interview"
  );

  return (
    <main className="flex-1 bg-[#f5f7fb]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <section className="flex flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Stay prepared
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Interview hub
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Keep the opportunities at interview stage in one clear view.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-indigo-50 px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-indigo-700 shadow-sm">
              {interviews.length}
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {interviews.length === 1 ? "Interview" : "Interviews"}
              </p>
              <p className="text-xs text-slate-500">in your pipeline</p>
            </div>
          </div>
        </section>

        <section className="mt-8" aria-label="Interview-stage applications">
          {interviews.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M16 3v4M8 3v4M3 10h18M8 14h3m-3 3h7" />
                </svg>
              </span>
              <h2 className="mt-5 text-lg font-semibold text-slate-950">
                No interviews in your pipeline yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                When an application reaches the interview stage, it will appear
                here so you can keep your next steps in view.
              </p>
              <Link
                to="/applications"
                className="mt-6 inline-flex rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 transition hover:-translate-y-0.5 hover:bg-indigo-700"
              >
                Review applications
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {interviews.map((interview) => (
                <article
                  key={interview.id}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-50 to-violet-100 text-lg font-bold text-indigo-700 ring-1 ring-inset ring-indigo-100">
                        {interview.initials ||
                          interview.company?.charAt(0)?.toUpperCase() ||
                          "?"}
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold text-slate-950">
                          {interview.company}
                        </h2>
                        <p className="mt-1 truncate text-sm text-slate-500">
                          {interview.role}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/10">
                      Interview
                    </span>
                  </div>

                  <div className="mt-5 rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Interview details
                    </p>
                    <div className="mt-3 space-y-2.5 text-sm">
                      <p className="flex justify-between gap-3">
                        <span className="text-slate-500">Type</span>
                        <span className="text-right font-medium text-slate-700">
                          {interview.interviewType || "Not scheduled"}
                        </span>
                      </p>
                      <p className="flex justify-between gap-3">
                        <span className="text-slate-500">Date</span>
                        <span className="text-right font-medium text-slate-700">
                          {interview.interviewDate || "Not scheduled"}
                        </span>
                      </p>
                      <p className="flex justify-between gap-3">
                        <span className="text-slate-500">Time</span>
                        <span className="text-right font-medium text-slate-700">
                          {interview.interviewTime || "Not scheduled"}
                        </span>
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Interviews;

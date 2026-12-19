const Interviews = () => {
  // Sample interview details for the UI. These are not real scheduled appointments.
  const interviews = [
    {
      id: 1,
      company: "Microsoft",
      role: "Frontend Developer",
      date: "Dec 22, 2026",
      time: "11:00 AM",
      type: "Technical Interview",
    },
    {
      id: 2,
      company: "Deloitte",
      role: "Software Analyst",
      date: "Dec 24, 2026",
      time: "02:30 PM",
      type: "HR Interview",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Job Tracker
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">My Interviews</h1>
        <p className="mt-2 text-sm text-slate-500">
          Review your upcoming interview details.
        </p>

        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2" aria-label="Interview list">
          {interviews.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
              No interviews scheduled yet.
            </div>
          ) : (
            interviews.map((interview) => (
              <article
                key={interview.id}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {interview.company}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">{interview.role}</p>
                  </div>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    Upcoming
                  </span>
                </div>

                <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                  <p><span className="font-medium text-slate-800">Type:</span> {interview.type}</p>
                  <p><span className="font-medium text-slate-800">Date:</span> {interview.date}</p>
                  <p><span className="font-medium text-slate-800">Time:</span> {interview.time}</p>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
};

export default Interviews;

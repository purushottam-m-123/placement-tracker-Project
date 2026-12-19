const Dashboard = () => {
  // Demo figures for the dashboard overview. These are not database records yet.
  const stats = [
    {
      title: "Total Applications",
      value: 6,
      description: "Applications in your tracker",
      color: "bg-indigo-50 text-indigo-700",
    },
    {
      title: "Interviews",
      value: 1,
      description: "Currently at interview stage",
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Offers Received",
      value: 1,
      description: "Offers in your tracker",
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Rejected",
      value: 1,
      description: "Applications marked rejected",
      color: "bg-red-50 text-red-700",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Overview
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Welcome to CareerTrack!
          </h1>
          <p className="mt-2 text-slate-500">
            Here's a quick overview of your job search progress.
          </p>
        </div>

        {/* Summary cards only: full application records live on the Applications page. */}
        <section
          aria-label="Application statistics"
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat) => (
            <article
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                <span className={`rounded-lg px-3 py-2 text-xs font-semibold ${stat.color}`}>
                  {stat.title === "Total Applications" ? "Tracked" : "Status"}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-500">{stat.description}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Keep your job search organized</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Use the Applications page to review your job records and the Interviews page
            to keep track of upcoming interview details. These figures are sample data
            and will be connected to your account after backend integration.
          </p>
        </section>
      </div>
    </main>
  );
};

export default Dashboard;

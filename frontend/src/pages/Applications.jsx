import ApplicationTable from "../components/ApplicationTable";

const Applications = () => {
  // Sample records for frontend development. Later these will come from the backend API.
  const applications = [
    {
      id: 1,
      initials: "G",
      company: "Google",
      role: "Frontend Developer",
      location: "Bangalore",
      appliedDate: "Dec 18, 2026",
      status: "Interview",
    },
    {
      id: 2,
      initials: "I",
      company: "Infosys",
      role: "System Engineer",
      location: "Pune",
      appliedDate: "Dec 16, 2026",
      status: "Applied",
    },
    {
      id: 3,
      initials: "T",
      company: "TCS",
      role: "Software Engineer",
      location: "Mumbai",
      appliedDate: "Dec 14, 2026",
      status: "Assessment",
    },
    {
      id: 4,
      initials: "A",
      company: "Accenture",
      role: "Associate Developer",
      location: "Hyderabad",
      appliedDate: "Dec 12, 2026",
      status: "Rejected",
    },
    {
      id: 5,
      initials: "D",
      company: "Deloitte",
      role: "Analyst",
      location: "Gurugram",
      appliedDate: "Dec 10, 2026",
      status: "Applied",
    },
    {
      id: 6,
      initials: "C",
      company: "Capgemini",
      role: "Full Stack Developer",
      location: "Pune",
      appliedDate: "Dec 08, 2026",
      status: "Offered",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Job Tracker
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              My Applications
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage and track all your job applications in one place.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Total Applications</p>
            <p className="mt-1 text-2xl font-bold text-indigo-600">
              {applications.length}
            </p>
          </div>
        </div>

        {/* Applications table */}
        <section className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">All Applications</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your complete job application history.
              </p>
            </div>
            <span className="text-sm font-medium text-slate-500">
              Showing {applications.length} records
            </span>
          </div>

          <ApplicationTable applications={applications} />
        </section>
      </div>
    </main>
  );
};

export default Applications;

const JobCard = ({ application }) => {
  // Application status ke according colors
  const statusStyles = {
    Applied: "bg-blue-50 text-blue-700 border-blue-200",
    Assessment: "bg-yellow-50 text-yellow-700 border-yellow-200",
    Interview: "bg-indigo-50 text-indigo-700 border-indigo-200",
    Offered: "bg-green-50 text-green-700 border-green-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };

  // Company initial
  const companyInitial =
    application.initials || application.company?.charAt(0).toUpperCase() || "J";

  // Status styling
  const badgeStyle =
    statusStyles[application.status] ||
    "bg-slate-50 text-slate-600 border-slate-200";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md">
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        {/* Company Information */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-600">
            {companyInitial}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-slate-900">
              {application.company}
            </h3>

            <p className="mt-1 truncate text-sm text-slate-500">
              {application.role}
            </p>
          </div>
        </div>

        {/* Application Status */}
        <span
          className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyle}`}
        >
          {application.status}
        </span>
      </div>

      {/* Card Divider */}
      <div className="my-5 border-t border-slate-100"></div>

      {/* Job Details */}
      <div className="grid grid-cols-2 gap-4">
        {/* Location */}
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Location
          </p>

          <p className="mt-2 text-sm font-medium text-slate-700">
            {application.location || "Not specified"}
          </p>
        </div>

        {/* Applied Date */}
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Applied Date
          </p>

          <p className="mt-2 text-sm font-medium text-slate-700">
            {application.appliedDate || "Not specified"}
          </p>
        </div>
      </div>
    </article>
  );
};

export default JobCard;

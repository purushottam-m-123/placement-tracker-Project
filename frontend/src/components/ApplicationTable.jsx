const columns = ["Company", "Position", "Location", "Applied date", "Status"];
const statuses = ["Applied", "Assessment", "Interview", "Offered", "Rejected"];
const statusSelectStyles = {
  Applied: "border-sky-200 bg-sky-50 text-sky-700",
  Assessment: "border-amber-200 bg-amber-50 text-amber-700",
  Interview: "border-indigo-200 bg-indigo-50 text-indigo-700",
  Offered: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-rose-200 bg-rose-50 text-rose-700",
};

const ApplicationTable = ({
  applications = [],
  emptyMessage = "No applications found.",
  onStatusChange,
  onDelete,
}) => (
  <div className="w-full overflow-x-auto">
    <table className="w-full min-w-190 text-left">
      <thead>
        <tr className="border-b border-slate-100 bg-slate-50/80">
          {columns.map((column) => (
            <th
              key={column}
              scope="col"
              className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-6"
            >
              {column}
            </th>
          ))}
          <th
            scope="col"
            className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-6"
          >
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {applications.length === 0 ? (
          <tr>
            <td
              colSpan={columns.length + 1}
              className="px-6 py-14 text-center text-sm text-slate-500"
            >
              {emptyMessage}
            </td>
          </tr>
        ) : (
          applications.map((application) => (
            <tr
              key={application.id}
              className="transition-colors hover:bg-slate-50/80"
            >
              <td className="px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700 ring-1 ring-inset ring-indigo-100">
                    {application.initials ||
                      application.company?.charAt(0)?.toUpperCase() ||
                      "?"}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {application.company}
                  </span>
                </div>
              </td>
              <td className="px-5 py-4 text-sm font-medium text-slate-700 sm:px-6">
                {application.role}
              </td>
              <td className="px-5 py-4 text-sm text-slate-600 sm:px-6">
                {application.location || "Not specified"}
              </td>
              <td className="px-5 py-4 text-sm text-slate-500 sm:px-6">
                {application.appliedDate || "Not provided"}
              </td>
              <td className="px-5 py-4 sm:px-6">
                <label className="sr-only" htmlFor={`status-${application.id}`}>
                  Update status for {application.company}
                </label>
                <select
                  id={`status-${application.id}`}
                  value={application.status}
                  onChange={(event) =>
                    onStatusChange(application.id, event.target.value)
                  }
                  className={`cursor-pointer rounded-full border py-1.5 pl-3 pr-7 text-xs font-semibold outline-none transition focus:ring-4 focus:ring-indigo-500/10 ${
                    statusSelectStyles[application.status] ||
                    "border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </td>
              <td className="px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        `Remove the ${application.company} application?`
                      )
                    ) {
                      onDelete(application.id);
                    }
                  }}
                  aria-label={`Remove ${application.company} application`}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M4 7h16m-10 4v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                  </svg>
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default ApplicationTable;

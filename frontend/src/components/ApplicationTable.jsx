const statusStyles = {
  Applied: "bg-blue-100 text-blue-700",
  Assessment: "bg-yellow-100 text-yellow-700",
  Interview: "bg-indigo-100 text-indigo-700",
  Offered: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

const ApplicationTable = ({ applications = [] }) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[800px] text-left">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Company
            </th>
            <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Position
            </th>
            <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Location
            </th>
            <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Applied Date
            </th>
            <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {applications.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">
                No applications found.
              </td>
            </tr>
          ) : (
            applications.map((application) => (
              <tr
                key={application.id}
                className="border-t border-slate-100 transition-colors hover:bg-slate-50"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-600">
                      {application.initials || application.company?.charAt(0) || "?"}
                    </span>
                    <span className="text-sm font-semibold text-slate-800">
                      {application.company}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-5 text-sm text-slate-600">
                  {application.role}
                </td>
                <td className="px-6 py-5 text-sm text-slate-600">
                  {application.location}
                </td>
                <td className="px-6 py-5 text-sm text-slate-500">
                  {application.appliedDate}
                </td>
                <td className="px-6 py-5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      statusStyles[application.status] || "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {application.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;

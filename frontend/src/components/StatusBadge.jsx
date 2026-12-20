const statusStyles = {
  Applied: "bg-sky-50 text-sky-700 ring-sky-600/10",
  Assessment: "bg-amber-50 text-amber-700 ring-amber-600/10",
  Interview: "bg-indigo-50 text-indigo-700 ring-indigo-600/10",
  Offered: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-600/10",
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${
      statusStyles[status] || "bg-slate-100 text-slate-700 ring-slate-600/10"
    }`}
  >
    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
    {status}
  </span>
);

export default StatusBadge;

const DashboardCard = ({ title, value, description, badge }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">{title}</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{value}</p>
        </div>
        {badge && <span className={`rounded-full px-3 py-1 text-sm font-semibold ${badge.className}`}>{badge.label}</span>}
      </div>
      {description && <p className="mt-4 text-sm text-slate-500">{description}</p>}
    </div>
  );
};

export default DashboardCard;

const ProfileCard = ({ user, todayRecord }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <h3 className="text-xl font-semibold text-slate-900">Profile Summary</h3>
      <p className="mt-3 text-sm text-slate-500">Welcome back, {user.name}.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Staff Name</p>
          <p className="mt-3 text-base font-semibold text-slate-900">{user.name}</p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Staff ID</p>
          <p className="mt-3 text-base font-semibold text-slate-900">{user.id}</p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Today Status</p>
          <p className="mt-3 text-base font-semibold text-slate-900">{todayRecord ? 'Checked In' : 'Pending'}</p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Current Role</p>
          <p className="mt-3 text-base font-semibold text-slate-900">Staff</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;

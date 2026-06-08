import { Outlet, useNavigate } from 'react-router-dom';
import { logout, getLoggedInUser } from '../services/authService.js';

const StaffLayout = () => {
  const navigate = useNavigate();
  const user = getLoggedInUser();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b border-slate-200 bg-white px-6 py-8 lg:w-80 lg:border-r lg:border-b-0">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">Femit Nexus</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">Staff Panel</h2>
            <p className="mt-2 text-sm text-slate-500">Smart school attendance tools for staff.</p>
          </div>

          <nav className="space-y-3">
            <button
              onClick={() => navigate('/staff')}
              className="w-full rounded-2xl bg-emerald-500 px-4 py-3 text-left text-white transition hover:bg-emerald-400"
            >
              Dashboard
            </button>
          </nav>

          <div className="mt-14 rounded-3xl bg-slate-950/5 p-5">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Logged in as</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{user?.name}</p>
            <p className="mt-2 text-sm text-slate-500">Staff ID: {user?.id}</p>
          </div>

          <button
            onClick={handleLogout}
            className="mt-8 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 transition hover:bg-slate-50"
          >
            Logout
          </button>
        </aside>

        <main className="flex-1 bg-slate-50 p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StaffLayout;

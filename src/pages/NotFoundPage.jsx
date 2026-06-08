import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-card">
        <h1 className="text-6xl font-semibold text-slate-900">404</h1>
        <p className="mt-4 text-xl text-slate-600">Page not found.</p>
        <Link
          to="/login"
          className="mt-8 inline-block rounded-2xl bg-emerald-500 px-6 py-3 text-white transition hover:bg-emerald-400"
        >
          Back to login
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

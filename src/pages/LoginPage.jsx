import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authenticateUser, getLoggedInUser, setLoggedInUser } from '../services/authService.js';

const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const user = getLoggedInUser();
    if (user) {
      navigate(`/${user.role}`, { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    const user = authenticateUser(username.trim(), password.trim());
    if (!user) {
      setError('Invalid credentials. Please try again.');
      return;
    }

    setLoggedInUser(user);
    navigate(`/${user.role}`, { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-700 bg-slate-900/95 p-8 shadow-card">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Femit Nexus</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Smart Attendance System</h1>
          <p className="mt-3 text-slate-400">Staff login to access check-in tools and attendance history.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="Enter your username"
              type="text"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="Enter your password"
              type="password"
              required
            />
          </div>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-2xl bg-emerald-500 px-5 py-3 text-white transition hover:bg-emerald-400"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

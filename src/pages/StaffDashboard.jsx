import { useEffect, useState } from 'react';
import { getLoggedInUser } from '../services/authService.js';
import {
  createCheckIn,
  createCheckOut,
  getRecordsByUser,
  getTodayRecordByUser
} from '../services/attendanceService.js';
import { getCurrentLocation } from '../services/locationService.js';
import { captureCameraPhoto } from '../services/cameraService.js';
import { formatTime, getAttendanceStatus } from '../utils/dateUtils.js';
import DashboardCard from '../components/DashboardCard.jsx';
import AttendanceTable from '../components/AttendanceTable.jsx';
import ProfileCard from '../components/ProfileCard.jsx';

const StaffDashboard = () => {
  const user = getLoggedInUser();
  const [records, setRecords] = useState([]);
  const [todayRecord, setTodayRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (!user) return;
    setRecords(getRecordsByUser(user.id));
    setTodayRecord(getTodayRecordByUser(user.id));
  }, [user]);

  const refreshData = () => {
    if (!user) return;
    setRecords(getRecordsByUser(user.id));
    setTodayRecord(getTodayRecordByUser(user.id));
  };

  const handleAction = async (action) => {
    setLoading(true);
    setNotification(null);

    try {
      const location = await getCurrentLocation();
      const photo = await captureCameraPhoto();

      if (action === 'checkin') {
        await createCheckIn(user, location, photo);
        setNotification({ type: 'success', message: 'Check-in recorded successfully.' });
      } else {
        await createCheckOut(user, location, photo);
        setNotification({ type: 'success', message: 'Check-out recorded successfully.' });
      }

      refreshData();
    } catch (error) {
      setNotification({ type: 'error', message: error.message || 'Failed to complete the action.' });
    } finally {
      setLoading(false);
    }
  };

  const todayStatus = todayRecord ? getAttendanceStatus(todayRecord.checkIn.time) : 'Pending';
  const checkOutStatus = todayRecord?.checkOut ? 'Checked out' : 'Pending';

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">Staff Dashboard</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-900">Welcome, {user?.name}</h1>
            <p className="mt-2 text-slate-500">Manage your attendance, location, and check-out directly from the dashboard.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              disabled={loading || !!todayRecord}
              onClick={() => handleAction('checkin')}
              className="rounded-2xl bg-emerald-500 px-6 py-3 text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {loading ? 'Processing...' : 'Check In'}
            </button>
            <button
              disabled={loading || !todayRecord || !!todayRecord.checkOut}
              onClick={() => handleAction('checkout')}
              className="rounded-2xl bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {loading ? 'Processing...' : 'Check Out'}
            </button>
          </div>
        </div>

        {notification && (
          <div className={`mt-6 rounded-3xl px-5 py-4 text-sm font-medium ${
            notification.type === 'success'
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-rose-100 text-rose-800'
          }`}>
            {notification.message}
          </div>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="grid gap-6 lg:grid-cols-3">
          <DashboardCard
            title="Today's Check-In"
            value={todayRecord ? formatTime(todayRecord.checkIn.time) : 'Pending'}
            description={`Status: ${todayStatus}`}
            badge={{
              label: todayRecord ? todayStatus : 'Waiting',
              className: todayRecord ? (todayStatus === 'Present' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800') : 'bg-slate-100 text-slate-700'
            }}
          />
          <DashboardCard
            title="Check-Out Status"
            value={todayRecord?.checkOut ? formatTime(todayRecord.checkOut.time) : 'Pending'}
            description={checkOutStatus}
            badge={{
              label: todayRecord?.checkOut ? 'Completed' : 'Pending',
              className: todayRecord?.checkOut ? 'bg-cyan-100 text-cyan-800' : 'bg-slate-100 text-slate-700'
            }}
          />
          <DashboardCard
            title="Attendance Count"
            value={records.length}
            description="Total records saved for this account"
            badge={{ label: 'History', className: 'bg-slate-100 text-slate-700' }}
          />
        </div>

        <ProfileCard user={user} todayRecord={todayRecord} />
      </div>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Attendance History</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">All records</h2>
          </div>
          {todayRecord && todayRecord.checkOut?.photo && (
            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-card sm:w-auto">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Latest Check-Out</p>
              <img src={todayRecord.checkOut.photo} alt="Check-out photo" className="mt-3 h-36 w-full rounded-3xl object-cover" />
            </div>
          )}
        </div>

        <AttendanceTable records={records} />
      </section>
    </div>
  );
};

export default StaffDashboard;

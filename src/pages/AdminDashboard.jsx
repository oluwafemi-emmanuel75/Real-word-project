import { useEffect, useMemo, useState } from 'react';
import { getAttendanceRecords, getAttendanceSummary } from '../services/attendanceService.js';
import { getStaffUsers } from '../services/authService.js';
import AttendanceTable from '../components/AttendanceTable.jsx';
import DashboardCard from '../components/DashboardCard.jsx';

const AdminDashboard = () => {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState('');
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    setRecords(getAttendanceRecords());
  }, []);

  const summary = useMemo(() => getAttendanceSummary(records), [records]);
  const staffUsers = useMemo(() => getStaffUsers(), []);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch = record.userName.toLowerCase().includes(search.toLowerCase());
      const matchesDate = filterDate ? record.date === filterDate : true;
      return matchesSearch && matchesDate;
    });
  }, [records, search, filterDate]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Admin Dashboard</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-900">Attendance Insights</h1>
            <p className="mt-2 text-slate-500">Review staff attendance records, search employees, and filter by date.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-4 xl:sticky xl:top-6 xl:z-20">
        <DashboardCard title="Total Staff" value={staffUsers.length} description="Active staff members" badge={{ label: 'Team', className: 'bg-slate-100 text-slate-800' }} />
        <DashboardCard title="Present Today" value={summary.presentToday} description="On-time arrivals" badge={{ label: 'Present', className: 'bg-emerald-100 text-emerald-800' }} />
        <DashboardCard title="Late Today" value={summary.lateToday} description="Arrivals after 7:30 AM" badge={{ label: 'Late', className: 'bg-amber-100 text-amber-800' }} />
        <DashboardCard title="Checked Out" value={summary.checkedOut} description="Staff who completed checkout" badge={{ label: 'Done', className: 'bg-cyan-100 text-cyan-800' }} />
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Attendance Records</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">All staff history</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by staff name"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200"
            />
            <input
              value={filterDate}
              onChange={(event) => setFilterDate(event.target.value)}
              type="date"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200"
            />
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5 text-sm text-slate-500">
        Showing {filteredRecords.length} record{filteredRecords.length === 1 ? '' : 's'}
      </div>

      <AttendanceTable records={filteredRecords} showUser />
    </div>
  );
};

export default AdminDashboard;

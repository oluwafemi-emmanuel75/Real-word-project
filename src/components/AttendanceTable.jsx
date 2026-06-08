import { formatTime, getAttendanceStatus } from '../utils/dateUtils.js';

const AttendanceTable = ({ records, showUser = false }) => {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-card">
      <table className="min-w-full divide-y divide-slate-200 text-left">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Date</th>
            {showUser && <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Staff</th>}
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Check-In</th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Check-Out</th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Location</th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {records.length === 0 ? (
            <tr>
              <td colSpan={showUser ? '6' : '5'} className="px-6 py-8 text-center text-sm text-slate-500">
                No attendance records found.
              </td>
            </tr>
          ) : (
            records.map((record) => {
              const status = getAttendanceStatus(record.checkIn.time);
              return (
                <tr key={record.id}>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-700">{record.date}</td>
                  {showUser && <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-700">{record.userName}</td>}
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-700">{formatTime(record.checkIn.time)}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-700">
                    {record.checkOut ? formatTime(record.checkOut.time) : '—'}
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-700">
                    {record.checkIn.latitude.toFixed(4)}, {record.checkIn.longitude.toFixed(4)}
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                        status === 'Present'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {status}
                    </span>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;

export const formatTime = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

export const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const getTodayKey = () => {
  return new Date().toISOString().slice(0, 10);
};

export const getAttendanceStatus = (isoString) => {
  const date = new Date(isoString);
  const hour = date.getHours();
  const minute = date.getMinutes();
  const beforeLate = hour < 7 || (hour === 7 && minute <= 30);
  return beforeLate ? 'Present' : 'Late';
};

export const getStatusBadgeClasses = (status) => {
  if (status === 'Present') return 'bg-emerald-100 text-emerald-800';
  if (status === 'Late') return 'bg-amber-100 text-amber-800';
  return 'bg-slate-100 text-slate-800';
};

export const getAttendanceSummaryLabel = (record) => {
  if (!record?.checkIn) return 'No check-in yet';
  return getAttendanceStatus(record.checkIn.time);
};

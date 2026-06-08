import { getTodayKey, formatTime, getAttendanceStatus } from '../utils/dateUtils.js';

const RECORD_KEY = 'femitNexusAttendance';

const loadRecords = () => {
  const stored = localStorage.getItem(RECORD_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveRecords = (records) => {
  localStorage.setItem(RECORD_KEY, JSON.stringify(records));
};

const createRecordId = () => {
  return `record-${Math.random().toString(36).slice(2, 10)}`;
};

export const getAttendanceRecords = () => {
  return loadRecords();
};

export const getRecordsByUser = (userId) => {
  return loadRecords().filter((record) => record.userId === userId);
};

export const getTodayRecordByUser = (userId) => {
  const today = getTodayKey();
  return loadRecords().find((record) => record.userId === userId && record.date === today) || null;
};

export const createCheckIn = async ({ id, name }, location, photo) => {
  const today = getTodayKey();
  const records = loadRecords();
  const existing = records.find((record) => record.userId === id && record.date === today);

  if (existing) {
    throw new Error('You have already checked in today.');
  }

  const now = new Date();
  const checkInTime = now.toISOString();
  const record = {
    id: createRecordId(),
    date: today,
    userId: id,
    userName: name,
    checkIn: {
      time: checkInTime,
      latitude: location.latitude,
      longitude: location.longitude,
      photo
    },
    checkOut: null
  };

  records.unshift(record);
  saveRecords(records);
  return record;
};

export const createCheckOut = async ({ id, name }, location, photo) => {
  const today = getTodayKey();
  const records = loadRecords();
  const index = records.findIndex((record) => record.userId === id && record.date === today);

  if (index === -1) {
    throw new Error('No check-in record found for today.');
  }

  if (records[index].checkOut) {
    throw new Error('You have already checked out today.');
  }

  const now = new Date();
  records[index].checkOut = {
    time: now.toISOString(),
    latitude: location.latitude,
    longitude: location.longitude,
    photo
  };

  saveRecords(records);
  return records[index];
};

export const getAttendanceSummary = (records) => {
  const todayKey = getTodayKey();
  const todayRecords = records.filter((record) => record.date === todayKey);

  const presentToday = todayRecords.filter((record) => {
    return getAttendanceStatus(record.checkIn.time) === 'Present';
  }).length;

  const lateToday = todayRecords.filter((record) => {
    return getAttendanceStatus(record.checkIn.time) === 'Late';
  }).length;

  const checkedOut = todayRecords.filter((record) => record.checkOut).length;

  return {
    presentToday,
    lateToday,
    checkedOut
  };
};

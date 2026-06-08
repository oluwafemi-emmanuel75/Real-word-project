import { initializeLocalStorage } from './storageService.js';

const USER_KEY = 'femitNexusUsers';
const LOGGED_USER_KEY = 'femitNexusLoggedInUser';

const defaultUsers = [
  {
    id: 'staff-001',
    name: 'Headmaster Abiola Akin',
    username: 'headmaster',
    password: 'master123',
    role: 'staff'
  },
  {
    id: 'staff-002',
    name: 'Mrs. Adaeze Nnaji',
    username: 'adaeze',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'staff-003',
    name: 'Mr. Olumide Adeoye',
    username: 'olumide',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'staff-004',
    name: 'Ms. Zainab Hassan',
    username: 'zainab',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'staff-005',
    name: 'Mr. Samuel Johnson',
    username: 'samuel',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'staff-006',
    name: 'Ms. Grace Kalu',
    username: 'grace',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'staff-007',
    name: 'Mr. David Mensah',
    username: 'david',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'staff-008',
    name: 'Ms. Esther Adebayo',
    username: 'esther',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'staff-009',
    name: 'Mr. Joseph Owusu',
    username: 'joseph',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'staff-010',
    name: 'Ms. Rita Okeke',
    username: 'rita',
    password: 'teach123',
    role: 'staff'
  },
  {
    id: 'admin-001',
    name: 'Principal Admin',
    username: 'admin',
    password: 'admin123',
    role: 'admin'
  }
];

initializeLocalStorage(USER_KEY, defaultUsers);

export const getUsers = () => {
  return JSON.parse(localStorage.getItem(USER_KEY) || '[]');
};

export const authenticateUser = (username, password) => {
  const users = getUsers();
  return users.find((user) => user.username === username && user.password === password) || null;
};

export const setLoggedInUser = (user) => {
  if (user) {
    localStorage.setItem(LOGGED_USER_KEY, JSON.stringify(user));
  }
};

export const getLoggedInUser = () => {
  const stored = localStorage.getItem(LOGGED_USER_KEY);
  return stored ? JSON.parse(stored) : null;
};

export const logout = () => {
  localStorage.removeItem(LOGGED_USER_KEY);
};

export const getStaffUsers = () => {
  return getUsers().filter((user) => user.role === 'staff');
};

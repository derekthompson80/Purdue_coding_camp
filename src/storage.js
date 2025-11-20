// Simple JSON storage using localStorage
const USERS_KEY = 'hrportal_users';
const PROFILES_KEY = 'hrportal_profiles';
const SESSION_KEY = 'hrportal_session';
const LEAVE_REQUESTS_KEY = 'hrportal_leave_requests';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('Storage parse error for', key, e);
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('Storage write error for', key, e);
  }
}

export const storage = {
  // Users
  getUsers() {
    return readJson(USERS_KEY, []);
  },
  addUser(user) {
    const users = readJson(USERS_KEY, []);
    users.push(user);
    writeJson(USERS_KEY, users);
    return user;
  },
  findUserByEmail(email) {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  // Session
  getSession() {
    return readJson(SESSION_KEY, null);
  },
  setSession(user) {
    writeJson(SESSION_KEY, user);
  },
  clearSession() {
    localStorage.removeItem(SESSION_KEY);
  },

  // Employee Profiles
  getProfiles() {
    return readJson(PROFILES_KEY, []);
  },
  upsertProfile(profile) {
    const list = readJson(PROFILES_KEY, []);
    const idx = list.findIndex(p => p.email.toLowerCase() === profile.email.toLowerCase());
    if (idx >= 0) list[idx] = { ...list[idx], ...profile };
    else list.push(profile);
    writeJson(PROFILES_KEY, list);
    return profile;
  },
  deleteProfile(email) {
    const list = readJson(PROFILES_KEY, []);
    const updated = list.filter(p => (p.email || '').toLowerCase() !== email.toLowerCase());
    writeJson(PROFILES_KEY, updated);
    return list.length !== updated.length;
  },
  getProfileByEmail(email) {
    return this.getProfiles().find(p => p.email.toLowerCase() === email.toLowerCase());
  },

  // Leave Requests
  getLeaveRequests() {
    return readJson(LEAVE_REQUESTS_KEY, []);
  },
  addLeaveRequest(request) {
    const requests = readJson(LEAVE_REQUESTS_KEY, []);
    const newRequest = {
      id: Date.now().toString(),
      ...request,
      status: 'Pending',
      submittedAt: new Date().toISOString()
    };
    requests.push(newRequest);
    writeJson(LEAVE_REQUESTS_KEY, requests);
    return newRequest;
  },
  updateLeaveRequest(id, updates) {
    const requests = readJson(LEAVE_REQUESTS_KEY, []);
    const idx = requests.findIndex(r => r.id === id);
    if (idx >= 0) {
      requests[idx] = { ...requests[idx], ...updates };
      writeJson(LEAVE_REQUESTS_KEY, requests);
      return requests[idx];
    }
    return null;
  },
  getLeaveRequestsByEmail(email) {
    return this.getLeaveRequests().filter(r => r.email.toLowerCase() === email.toLowerCase());
  },
  deleteLeaveRequest(id) {
    const requests = readJson(LEAVE_REQUESTS_KEY, []);
    const updated = requests.filter(r => r.id !== id);
    writeJson(LEAVE_REQUESTS_KEY, updated);
    return requests.length !== updated.length;
  }
};

export const roles = {
  HR: 'HR',
  EMPLOYEE: 'Employee'
};

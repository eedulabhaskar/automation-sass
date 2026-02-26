
import { User, AgentJob } from '../types';
import { MOCK_USER, MOCK_JOBS } from '../constants';

const STORAGE_KEYS = {
  USER: 'autolink_user',
  JOBS: 'autolink_jobs'
};

export const getStoredUser = (): User => {
  const stored = localStorage.getItem(STORAGE_KEYS.USER);
  return stored ? JSON.parse(stored) : MOCK_USER;
};

const LOCAL_USER_ID_KEY = 'autolink_user_id';

const generateLocalUuid = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  // Fallback UUID v4 generator for older environments
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const getOrCreateLocalUserId = () => {
  const existing = localStorage.getItem(LOCAL_USER_ID_KEY);
  if (existing) return existing;

  const newId = generateLocalUuid();
  localStorage.setItem(LOCAL_USER_ID_KEY, newId);
  return newId;
};

export const saveUser = (user: User) => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const getStoredJobs = (): AgentJob[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.JOBS);
  return stored ? JSON.parse(stored) : MOCK_JOBS;
};

export const saveJobs = (jobs: AgentJob[]) => {
  localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
};

export const addJob = (job: AgentJob) => {
  const jobs = getStoredJobs();
  const updated = [job, ...jobs];
  saveJobs(updated);
  return updated;
};

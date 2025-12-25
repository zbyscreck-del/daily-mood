import { AssessmentRecord } from '../types';

const STORAGE_KEY = 'cbt_mood_tracker_logs';

export const saveRecord = (record: AssessmentRecord): void => {
  try {
    const existing = getRecords();
    const updated = [record, ...existing];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save record:', error);
  }
};

export const getRecords = (): AssessmentRecord[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to retrieve records:', error);
    return [];
  }
};

export const clearRecords = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

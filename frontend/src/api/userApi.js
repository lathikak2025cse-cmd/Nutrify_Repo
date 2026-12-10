import axiosClient from './axiosClient';

/**
 * GET /Users (Admin only in index.js)
 */
export async function getAllUsers() {
  const res = await axiosClient.get('/Users');
  return Array.isArray(res.data) ? res.data : [];
}

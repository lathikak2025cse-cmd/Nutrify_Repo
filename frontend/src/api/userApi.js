import axiosClient from './axiosClient';

/**
 * GET /api/users (Admin only)
 */
export async function getAllUsers() {
  const res = await axiosClient.get('/api/users');
  return Array.isArray(res.data) ? res.data : [];
}

/**
 * GET /api/users/profile
 */
export async function getProfile() {
  const res = await axiosClient.get('/api/users/profile');
  return res.data;
}

/**
 * PUT /api/users/profile
 */
export async function updateProfile(payload) {
  const res = await axiosClient.put('/api/users/profile', {
    name: String(payload.name).trim(),
    age: Number(payload.age),
    height: Number(payload.height),
    weight: Number(payload.weight),
  });
  return res.data;
}

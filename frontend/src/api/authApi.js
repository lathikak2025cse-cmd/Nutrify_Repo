import axiosClient from './axiosClient';

/**
 * POST /api/users/register
 * Expects numeric age, height, weight per userSchema.
 */
export async function registerUser(payload) {
  const body = {
    name: String(payload.name).trim(),
    age: Number(payload.age),
    email: String(payload.email).trim().toLowerCase(),
    password: String(payload.password),
    height: Number(payload.height),
    weight: Number(payload.weight),
    role: payload.role,
  };
  const res = await axiosClient.post('/api/users/register', body);
  return res.data;
}

/**
 * POST /api/users/login
 */
export async function loginUser({ email, password }) {
  const res = await axiosClient.post('/api/users/login', {
    email: String(email).trim(),
    password: String(password),
  });
  return res.data;
}

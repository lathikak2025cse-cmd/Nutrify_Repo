import axiosClient from './axiosClient';

/**
 * POST /register
 * Expects numeric age, height, weight per userSchema.
 */
export async function registerUser(payload) {
  const body = {
    name: String(payload.name).trim(),
    age: Number(payload.age),
    email: String(payload.email).trim(),
    password: String(payload.password),
    height: Number(payload.height),
    weight: Number(payload.weight),
    role: payload.role,
  };
  const res = await axiosClient.post('/register', body);
  return res.data;
}

/**
 * POST /login
 * Backend returns HTTP 200 even on wrong password / missing user;
 * check `data.Token` to confirm login success.
 */
export async function loginUser({ email, password }) {
  const res = await axiosClient.post('/login', {
    email: String(email).trim(),
    password: String(password),
  });
  return res.data;
}

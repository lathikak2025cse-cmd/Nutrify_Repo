import axiosClient from './axiosClient';
import { toBackendDateParam, toBackendTrackDateString } from '../utils/dateUtils';

/**
 * POST /addfoodTrack
 * trackSchema expects { userId, foodId, date (String), quantity (String) }.
 */
export async function addFoodToTrack({ userId, foodId, inputDate, quantity }) {
  const body = {
    userId,
    foodId,
    date: toBackendTrackDateString(inputDate),
    quantity: String(quantity).trim(),
  };
  const res = await axiosClient.post('/addfoodTrack', body);
  return res.data;
}

/**
 * GET /mytrack/:id/:date
 * Returns populated Track[] for user on selected date.
 */
export async function getTracksByDate(userId, inputDate) {
  const dateParam = encodeURIComponent(toBackendDateParam(inputDate));
  const res = await axiosClient.get(`/mytrack/${userId}/${dateParam}`);
  return Array.isArray(res.data) ? res.data : [];
}

/**
 * GET /mytrack/:id
 * Backend uses findOne({ userId: id }), returning a single track record or empty/null.
 */
export async function getSingleUserTrack(userId) {
  const res = await axiosClient.get(`/mytrack/${userId}`);
  return res.data || null;
}

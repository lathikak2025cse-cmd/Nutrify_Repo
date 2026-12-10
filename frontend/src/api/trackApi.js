import axiosClient from './axiosClient';
import { toBackendDateParam, toBackendTrackDateString } from '../utils/dateUtils';

/**
 * POST /api/tracks/addfoodTrack
 * trackSchema expects { userId, foodId, date (String), quantity (String) }.
 */
export async function addFoodToTrack({ userId, foodId, inputDate, quantity }) {
  const body = {
    userId,
    foodId,
    date: toBackendTrackDateString(inputDate),
    quantity: String(quantity).trim(),
  };
  const res = await axiosClient.post('/api/tracks/addfoodTrack', body);
  return res.data;
}

/**
 * GET /api/tracks/mytrack/:id/:date
 * Returns populated Track[] for user on selected date.
 */
export async function getTracksByDate(userId, inputDate) {
  const dateParam = encodeURIComponent(toBackendDateParam(inputDate));
  const res = await axiosClient.get(`/api/tracks/mytrack/${userId}/${dateParam}`);
  return Array.isArray(res.data) ? res.data : [];
}

/**
 * GET /api/tracks/mytrack/:id
 * Returns the earliest track record or null.
 */
export async function getSingleUserTrack(userId) {
  const res = await axiosClient.get(`/api/tracks/mytrack/${userId}`);
  return res.data || null;
}

/**
 * DELETE /api/tracks/:trackId
 */
export async function deleteTrackEntry(trackId) {
  const res = await axiosClient.delete(`/api/tracks/${trackId}`);
  return res.data;
}

/**
 * Returns today's local date as YYYY-MM-DD for <input type="date">.
 */
export function getTodayInputDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Converts YYYY-MM-DD into local-noon ISO string ("YYYY-MM-DDT12:00:00")
 * so backend `new Date(req.params.date)` never shifts day across UTC offsets.
 */
export function toBackendDateParam(inputDate) {
  if (!inputDate) return `${getTodayInputDate()}T12:00:00`;
  return `${inputDate}T12:00:00`;
}

/**
 * Converts YYYY-MM-DD into "D/M/YYYY" (no leading zeros) to match
 * index.js `userDate.getDate() + "/" + (userDate.getMonth() + 1) + "/" + userDate.getFullYear()`.
 */
export function toBackendTrackDateString(inputDate) {
  const [year, month, day] = (inputDate || getTodayInputDate()).split('-');
  return `${Number(day)}/${Number(month)}/${Number(year)}`;
}

/**
 * Human-readable date label for dashboard header.
 */
export function formatDisplayDate(inputDate) {
  const [year, month, day] = (inputDate || getTodayInputDate()).split('-').map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

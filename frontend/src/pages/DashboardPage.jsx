import { useEffect, useMemo, useState } from 'react';
import { Calendar, Plus, RefreshCw } from 'lucide-react';
import { getSingleUserTrack, getTracksByDate } from '../api/trackApi';
import MacroSummaryCards from '../components/tracking/MacroSummaryCards';
import MicroNutrientTable from '../components/tracking/MicroNutrientTable';
import QuickLogFoodModal from '../components/tracking/QuickLogFoodModal';
import TrackedFoodList from '../components/tracking/TrackedFoodList';
import { useAuth } from '../context/useAuth';
import { formatDisplayDate, getTodayInputDate } from '../utils/dateUtils';
import { aggregateDailyNutrition } from '../utils/nutritionCalc';

export default function DashboardPage() {
  const { user } = useAuth();
  const userId = user?.id;

  const [selectedDate, setSelectedDate] = useState(getTodayInputDate);
  const [refreshTick, setRefreshTick] = useState(0);
  const [entries, setEntries] = useState([]);
  const [firstTrack, setFirstTrack] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [showQuickLog, setShowQuickLog] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let active = true;

    Promise.all([
      getTracksByDate(userId, selectedDate),
      getSingleUserTrack(userId).catch(() => null),
    ])
      .then(([dailyData, singleTrack]) => {
        if (!active) return;
        setEntries(dailyData);
        setFirstTrack(singleTrack);
        setError('');
      })
      .catch((err) => {
        if (!active) return;
        setError(err.friendlyMessage || 'Failed to load daily nutrition tracking.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId, selectedDate, refreshTick]);

  const totals = useMemo(() => aggregateDailyNutrition(entries), [entries]);

  // Populated userId on tracked records gives us user profile metrics (name, height, weight, age) when available
  const populatedProfile = entries[0]?.userId && typeof entries[0].userId === 'object'
    ? entries[0].userId
    : null;

  const triggerRefresh = () => {
    setLoading(true);
    setRefreshTick((t) => t + 1);
  };

  const handleDateChange = (e) => {
    setLoading(true);
    setSelectedDate(e.target.value);
  };

  const handleTrackedSuccess = (message) => {
    setToast(message);
    triggerRefresh();
    setTimeout(() => setToast(''), 3500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Daily Nutrition Dashboard</h1>
          <p>
            {populatedProfile
              ? `${populatedProfile.name} (${populatedProfile.height} cm • ${populatedProfile.weight} kg) — `
              : ''}
            Showing summary for <strong>{formatDisplayDate(selectedDate)}</strong>
            {firstTrack?.date ? ` • Earliest logged date: ${firstTrack.date}` : ''}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={17} color="var(--text-muted)" />
            <input
              type="date"
              className="input"
              aria-label="Select tracking date"
              value={selectedDate}
              onChange={handleDateChange}
              style={{ width: 'auto' }}
            />
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={triggerRefresh}
            disabled={loading}
          >
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowQuickLog(true)}
          >
            <Plus size={16} />
            <span>Track Food</span>
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {toast && <div className="alert alert-success">{toast}</div>}

      <MacroSummaryCards totals={totals} />

      <div className="dashboard-grid">
        <TrackedFoodList
          entries={entries}
          loading={loading}
          onOpenQuickLog={() => setShowQuickLog(true)}
        />
        <MicroNutrientTable totals={totals} />
      </div>

      {showQuickLog && (
        <QuickLogFoodModal
          selectedDate={selectedDate}
          onClose={() => setShowQuickLog(false)}
          onTracked={handleTrackedSuccess}
        />
      )}
    </div>
  );
}

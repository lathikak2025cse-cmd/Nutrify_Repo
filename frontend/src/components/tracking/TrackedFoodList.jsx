import { Trash2, Utensils } from 'lucide-react';
import { computeEntryNutrition, roundNutrient } from '../../utils/nutritionCalc';

const FALLBACK_THUMB =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52"><rect width="52" height="52" rx="10" fill="#eef3ef"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#55695e" font-family="sans-serif" font-size="10">Food</text></svg>'
  );

export default function TrackedFoodList({
  entries,
  loading,
  deletingId,
  onDeleteTrack,
  onOpenQuickLog,
}) {
  return (
    <div className="card card-pad">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '12px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.15rem' }}>Tracked Foods ({entries.length})</h2>
          <p className="field-hint" style={{ margin: '2px 0 0' }}>
            Meals logged for the selected date
          </p>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={onOpenQuickLog}>
          + Log Food
        </button>
      </div>

      {loading ? (
        <div className="empty-state">Loading tracked entries...</div>
      ) : entries.length === 0 ? (
        <div className="empty-state">
          <Utensils size={32} />
          <p style={{ margin: '0 0 12px' }}>No foods tracked on this date yet.</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenQuickLog}>
            Search &amp; Log Your First Meal
          </button>
        </div>
      ) : (
        <div>
          {entries.map((entry) => {
            const food = entry.foodId;
            const scaled = computeEntryNutrition(entry);

            if (!food || typeof food !== 'object') {
              return (
                <div className="track-item" key={entry._id}>
                  <div>
                    <strong>Unknown Food Item</strong>
                    <div className="field-hint">Qty: {entry.quantity}</div>
                  </div>
                  {onDeleteTrack && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onDeleteTrack(entry._id)}
                      disabled={deletingId === entry._id}
                      aria-label="Remove entry"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              );
            }

            return (
              <div className="track-item" key={entry._id}>
                <div className="track-item-left">
                  <img
                    src={food.image || FALLBACK_THUMB}
                    alt={food.name}
                    className="track-thumb"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_THUMB;
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{food.name}</div>
                    <div className="field-hint">
                      {food.category} • Qty: <strong>{entry.quantity}</strong> (base serving:{' '}
                      {food.servingSize} {food.servingUnit || ''})
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                      {roundNutrient(scaled.calories, 0)} kcal
                    </div>
                    <div className="field-hint">
                      P {roundNutrient(scaled.protein)}g • C {roundNutrient(scaled.carbs)}g • F{' '}
                      {roundNutrient(scaled.fats)}g
                    </div>
                  </div>
                  {onDeleteTrack && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onDeleteTrack(entry._id)}
                      disabled={deletingId === entry._id}
                      aria-label={`Remove ${food.name}`}
                      title="Remove entry"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

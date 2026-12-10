import { Utensils } from 'lucide-react';
import { computeEntryNutrition, roundNutrient } from '../../utils/nutritionCalc';

export default function TrackedFoodList({ entries, loading, onOpenQuickLog }) {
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
                </div>
              );
            }

            return (
              <div className="track-item" key={entry._id}>
                <div className="track-item-left">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="track-thumb"
                    onError={(e) => {
                      e.currentTarget.style.visibility = 'hidden';
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{food.name}</div>
                    <div className="field-hint">
                      {food.category} • Qty: <strong>{entry.quantity}</strong> (base serving:{' '}
                      {food.servingSize})
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                    {roundNutrient(scaled.calories, 0)} kcal
                  </div>
                  <div className="field-hint">
                    P {roundNutrient(scaled.protein)}g • C {roundNutrient(scaled.carbs)}g • F{' '}
                    {roundNutrient(scaled.fats)}g
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

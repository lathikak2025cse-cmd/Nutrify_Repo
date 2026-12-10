import { useState } from 'react';
import { X } from 'lucide-react';
import { addFoodToTrack } from '../../api/trackApi';
import { useAuth } from '../../context/useAuth';
import { getTodayInputDate } from '../../utils/dateUtils';
import { getQuantityMultiplier, roundNutrient } from '../../utils/nutritionCalc';

export default function TrackFoodModal({ food, defaultDate, onClose, onTracked }) {
  const { user } = useAuth();
  const [quantity, setQuantity] = useState(String(food?.servingSize || 100));
  const [date, setDate] = useState(defaultDate || getTodayInputDate());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!food) return null;

  const multiplier = getQuantityMultiplier(quantity, food.servingSize);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const numericQty = parseFloat(quantity);
    if (!Number.isFinite(numericQty) || numericQty <= 0) {
      setError('Please enter a valid positive quantity (e.g., 100 or 150).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await addFoodToTrack({
        userId: user.id,
        foodId: food._id,
        inputDate: date,
        quantity: String(numericQty),
      });
      if (onTracked) onTracked(res?.message || 'Food Item added to your track', date);
      onClose();
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to add food to track.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Log {food.name}</h2>
            <p className="field-hint" style={{ margin: '2px 0 0' }}>
              Base serving size: {food.servingSize} ({food.calories} kcal)
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="track-qty">Quantity</label>
              <input
                id="track-qty"
                type="number"
                min="1"
                step="any"
                className="input"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
              <span className="field-hint">
                Stored as string per schema; scaled relative to {food.servingSize}
              </span>
            </div>

            <div className="field">
              <label htmlFor="track-date">Date</label>
              <input
                id="track-date"
                type="date"
                className="input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="card" style={{ padding: '14px', background: 'var(--bg)' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-muted)' }}>
              Estimated Nutrition for {quantity || 0}
            </div>
            <div className="food-macros-row" style={{ background: 'var(--surface)' }}>
              <div>
                <strong>{roundNutrient((food.calories || 0) * multiplier, 0)}</strong>
                <span>kcal</span>
              </div>
              <div>
                <strong>{roundNutrient((food.protein || 0) * multiplier)}g</strong>
                <span>Protein</span>
              </div>
              <div>
                <strong>{roundNutrient((food.carbs || 0) * multiplier)}g</strong>
                <span>Carbs</span>
              </div>
              <div>
                <strong>{roundNutrient((food.fats || 0) * multiplier)}g</strong>
                <span>Fats</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Add to Daily Track'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

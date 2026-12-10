import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { getAllFoods, searchFoodsByName } from '../../api/foodApi';
import { addFoodToTrack } from '../../api/trackApi';
import { useAuth } from '../../context/useAuth';
import { getQuantityMultiplier, roundNutrient } from '../../utils/nutritionCalc';

export default function QuickLogFoodModal({ selectedDate, onClose, onTracked }) {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState('100');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const list = query.trim()
          ? await searchFoodsByName(query)
          : await getAllFoods();
        if (active) setFoods(list);
      } catch (err) {
        if (active) setError(err.friendlyMessage || 'Failed to load foods');
      } finally {
        if (active) setLoading(false);
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  const handleSelectFood = (food) => {
    setSelectedFood(food);
    setQuantity(String(food.servingSize || 100));
    setError('');
  };

  const handleLog = async (e) => {
    e.preventDefault();
    if (!selectedFood) return;
    const numQty = parseFloat(quantity);
    if (!Number.isFinite(numQty) || numQty <= 0) {
      setError('Quantity must be a positive number.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await addFoodToTrack({
        userId: user.id,
        foodId: selectedFood._id,
        inputDate: selectedDate,
        quantity: String(numQty),
      });
      onTracked(res?.message || 'Food Item added to your track');
      onClose();
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to log food');
    } finally {
      setSubmitting(false);
    }
  };

  const mult = selectedFood ? getQuantityMultiplier(quantity, selectedFood.servingSize) : 0;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Log Food to Track</h2>
            <p className="field-hint" style={{ margin: '2px 0 0' }}>
              Search foods via GET /foods/:name and save to {selectedDate}
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="search-wrap" style={{ marginBottom: '12px' }}>
          <Search size={16} />
          <input
            type="text"
            className="input"
            placeholder="Search food name (e.g., Paneer, Apple, Rice)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div
          style={{
            maxHeight: '210px',
            overflowY: 'auto',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            marginBottom: '14px',
          }}
        >
          {loading ? (
            <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)' }}>
              Searching foods...
            </div>
          ) : foods.length === 0 ? (
            <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No matching foods found.
            </div>
          ) : (
            foods.map((food) => {
              const isSelected = selectedFood?._id === food._id;
              return (
                <button
                  type="button"
                  key={food._id}
                  onClick={() => handleSelectFood(food)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    border: 'none',
                    borderBottom: '1px solid var(--border)',
                    background: isSelected ? 'var(--primary-soft)' : 'var(--surface)',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{food.name}</div>
                    <div className="field-hint">
                      {food.category} • {food.foodType}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--primary-hover)' }}>
                    {food.calories} kcal / {food.servingSize}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {selectedFood && (
          <form onSubmit={handleLog} className="form-grid">
            <div className="field">
              <label htmlFor="quick-qty">
                Quantity for <strong>{selectedFood.name}</strong>
              </label>
              <input
                id="quick-qty"
                type="number"
                min="1"
                step="any"
                className="input"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
              <span className="field-hint">
                Preview: {roundNutrient((selectedFood.calories || 0) * mult, 0)} kcal • P{' '}
                {roundNutrient((selectedFood.protein || 0) * mult)}g • C{' '}
                {roundNutrient((selectedFood.carbs || 0) * mult)}g • F{' '}
                {roundNutrient((selectedFood.fats || 0) * mult)}g
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Adding...' : 'Save to Track'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

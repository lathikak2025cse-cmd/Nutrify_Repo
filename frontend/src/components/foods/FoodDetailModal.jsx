import { X } from 'lucide-react';

export default function FoodDetailModal({ food, onClose, onTrackFood }) {
  if (!food) return null;

  const nutrientRows = [
    ['Calories', `${food.calories} kcal`],
    ['Protein', `${food.protein} g`],
    ['Carbohydrates', `${food.carbs} g`],
    ['Fats', `${food.fats} g`],
    ['Fiber', `${food.fiber} g`],
    ['Sugar', `${food.sugar} g`],
    ['Saturated Fat', `${food.saturatedFat} g`],
    ['Cholesterol', `${food.cholesterol} mg`],
    ['Sodium', `${food.sodium} mg`],
    ['Potassium', `${food.potassium} mg`],
    ['Vitamin C', `${food.vitaminC} mg`],
    ['Calcium', `${food.calcium} mg`],
    ['Iron', `${food.iron} mg`],
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.3rem' }}>{food.name}</h2>
            <p className="field-hint" style={{ margin: '2px 0 0' }}>
              {food.category} • {food.foodType} • Per {food.servingSize} serving
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <table className="micro-table">
          <thead>
            <tr>
              <th>Nutrient</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {nutrientRows.map(([label, val]) => (
              <tr key={label}>
                <td>{label}</td>
                <td>
                  <strong>{val}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '18px' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onTrackFood(food);
            }}
          >
            Track This Food
          </button>
        </div>
      </div>
    </div>
  );
}

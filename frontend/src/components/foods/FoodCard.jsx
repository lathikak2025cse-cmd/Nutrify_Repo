import { Eye, Plus } from 'lucide-react';

const FALLBACK_FOOD_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="#eef3ef"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#55695e" font-family="sans-serif" font-size="16">No Food Image</text></svg>'
  );

export default function FoodCard({ food, onViewDetails, onTrackFood }) {
  const isVeg = food.foodType === 'Vegetarian';

  return (
    <article className="card food-card">
      <div className="food-img-wrap">
        <img
          src={food.image || FALLBACK_FOOD_IMG}
          alt={food.name}
          className="food-img"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_FOOD_IMG;
          }}
        />
      </div>

      <div className="food-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
          <span className="badge badge-cat">{food.category}</span>
          <span className={`badge ${isVeg ? 'badge-veg' : 'badge-nonveg'}`}>
            {food.foodType}
          </span>
        </div>

        <div>
          <h3 style={{ fontSize: '1.08rem', marginBottom: '2px' }}>{food.name}</h3>
          <span className="field-hint">
            Serving: {food.servingSize} (Unit code: {food.servingUnit})
          </span>
        </div>

        <div className="food-macros-row">
          <div>
            <strong>{food.calories}</strong>
            <span>kcal</span>
          </div>
          <div>
            <strong>{food.protein}g</strong>
            <span>Protein</span>
          </div>
          <div>
            <strong>{food.carbs}g</strong>
            <span>Carbs</span>
          </div>
          <div>
            <strong>{food.fats}g</strong>
            <span>Fats</span>
          </div>
        </div>

        <div className="food-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onViewDetails(food)}
          >
            <Eye size={15} />
            <span>Nutrients</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onTrackFood(food)}
          >
            <Plus size={15} />
            <span>Track</span>
          </button>
        </div>
      </div>
    </article>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Apple, Search } from 'lucide-react';
import { getAllFoods, searchFoodsByName } from '../api/foodApi';
import FoodCard from '../components/foods/FoodCard';
import FoodDetailModal from '../components/foods/FoodDetailModal';
import TrackFoodModal from '../components/foods/TrackFoodModal';
import { FOOD_CATEGORIES, FOOD_TYPES } from '../constants/foodConstants';

export default function FoodsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [detailFood, setDetailFood] = useState(null);
  const [trackFood, setTrackFood] = useState(null);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const data = searchTerm.trim()
          ? await searchFoodsByName(searchTerm)
          : await getAllFoods();
        if (active) setFoods(data);
      } catch (err) {
        if (active) setError(err.friendlyMessage || 'Failed to load foods.');
      } finally {
        if (active) setLoading(false);
      }
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchTerm]);

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const catMatch = categoryFilter === 'All' || food.category === categoryFilter;
      const typeMatch = typeFilter === 'All' || food.foodType === typeFilter;
      return catMatch && typeMatch;
    });
  }, [foods, categoryFilter, typeFilter]);

  const handleTracked = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Food Explorer</h1>
          <p>Browse all dishes, search by name, inspect micronutrients, and log to your daily track</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-wrap">
          <Search size={17} />
          <input
            type="text"
            className="input"
            placeholder="Search foods by name (uses GET /foods/:name)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="select"
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={{ width: 'auto', minWidth: '165px' }}
        >
          <option value="All">All Categories</option>
          {FOOD_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          className="select"
          aria-label="Filter by food type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          style={{ width: 'auto', minWidth: '165px' }}
        >
          <option value="All">All Food Types</option>
          {FOOD_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {toast && <div className="alert alert-success">{toast}</div>}

      {loading ? (
        <div className="card card-pad empty-state">Loading food database...</div>
      ) : filteredFoods.length === 0 ? (
        <div className="card card-pad empty-state">
          <Apple size={34} />
          <p style={{ margin: 0 }}>No foods matched your search or filter criteria.</p>
        </div>
      ) : (
        <div className="food-grid">
          {filteredFoods.map((food) => (
            <FoodCard
              key={food._id}
              food={food}
              onViewDetails={setDetailFood}
              onTrackFood={setTrackFood}
            />
          ))}
        </div>
      )}

      {detailFood && (
        <FoodDetailModal
          food={detailFood}
          onClose={() => setDetailFood(null)}
          onTrackFood={setTrackFood}
        />
      )}

      {trackFood && (
        <TrackFoodModal
          food={trackFood}
          onClose={() => setTrackFood(null)}
          onTracked={handleTracked}
        />
      )}
    </div>
  );
}

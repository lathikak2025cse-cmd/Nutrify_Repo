import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { addNewFood } from '../api/foodApi';
import { FOOD_CATEGORIES, FOOD_TYPES } from '../constants/foodConstants';

const INITIAL_FOOD_FORM = {
  name: '',
  category: 'Fruits',
  image: '',
  servingSize: '100',
  servingUnit: 'g',
  calories: '',
  protein: '',
  carbs: '',
  fats: '',
  fiber: '',
  sugar: '',
  saturatedFat: '',
  cholesterol: '',
  sodium: '',
  potassium: '',
  vitaminC: '',
  calcium: '',
  iron: '',
  foodType: 'Vegetarian',
};

const NUMERIC_FIELDS = [
  { name: 'servingSize', label: 'Serving Size', hint: 'Numeric (e.g. 100)' },
  { name: 'calories', label: 'Calories (kcal)' },
  { name: 'protein', label: 'Protein (g)' },
  { name: 'carbs', label: 'Carbs (g)' },
  { name: 'fats', label: 'Fats (g)' },
  { name: 'fiber', label: 'Fiber (g)' },
  { name: 'sugar', label: 'Sugar (g)' },
  { name: 'saturatedFat', label: 'Saturated Fat (g)' },
  { name: 'cholesterol', label: 'Cholesterol (mg)' },
  { name: 'sodium', label: 'Sodium (mg)' },
  { name: 'potassium', label: 'Potassium (mg)' },
  { name: 'vitaminC', label: 'Vitamin C (mg)' },
  { name: 'calcium', label: 'Calcium (mg)' },
  { name: 'iron', label: 'Iron (mg)' },
];

export default function AdminAddFoodPage() {
  const [form, setForm] = useState(INITIAL_FOOD_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (form.name.trim().length < 2) {
      return 'Food name must be at least 2 characters.';
    }
    if (!FOOD_CATEGORIES.includes(form.category)) {
      return 'Please select a valid food category.';
    }
    if (!FOOD_TYPES.includes(form.foodType)) {
      return 'Please select a valid food type.';
    }
    if (!form.image.trim()) {
      return 'Image URL is required.';
    }
    if (!form.servingUnit.trim()) {
      return 'Serving unit is required.';
    }
    for (const field of NUMERIC_FIELDS) {
      const raw = form[field.name];
      if (raw === '' || !Number.isFinite(Number(raw)) || Number(raw) < 0) {
        return `${field.label} must be a valid non-negative number.`;
      }
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await addNewFood(form);
      setSuccess(res?.message || 'Food Item Added Successfully');
      setForm(INITIAL_FOOD_FORM);
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to add food item.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Admin: Add New Food</h1>
          <p>Create a new food entry in the database (POST /api/foods — Admin role required)</p>
        </div>
      </div>

      <div className="card card-pad">
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-grid-3">
            <div className="field">
              <label htmlFor="food-name">Food Name</label>
              <input
                id="food-name"
                name="name"
                type="text"
                minLength={2}
                className="input"
                placeholder="e.g. Paneer Tikka"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="food-category">Category</label>
              <select
                id="food-category"
                name="category"
                className="select"
                value={form.category}
                onChange={handleChange}
                required
              >
                {FOOD_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="food-type">Food Type</label>
              <select
                id="food-type"
                name="foodType"
                className="select"
                value={form.foodType}
                onChange={handleChange}
                required
              >
                {FOOD_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="food-image">Image URL</label>
              <input
                id="food-image"
                name="image"
                type="text"
                className="input"
                placeholder="https://example.com/food.jpg"
                value={form.image}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="food-servingUnit">Serving Unit</label>
              <input
                id="food-servingUnit"
                name="servingUnit"
                type="text"
                className="input"
                placeholder="e.g. g, ml, piece"
                value={form.servingUnit}
                onChange={handleChange}
                required
              />
              <span className="field-hint">Unit label such as g, ml, piece, cup</span>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: '14px',
              marginTop: '4px',
            }}
          >
            <h2 style={{ fontSize: '1.05rem', marginBottom: '12px' }}>
              Nutrition &amp; Serving Fields (All Numeric)
            </h2>
            <div className="form-grid-3">
              {NUMERIC_FIELDS.map((field) => (
                <div className="field" key={field.name}>
                  <label htmlFor={`food-${field.name}`}>{field.label}</label>
                  <input
                    id={`food-${field.name}`}
                    name={field.name}
                    type="number"
                    min={0}
                    step="any"
                    className="input"
                    value={form[field.name]}
                    onChange={handleChange}
                    required
                  />
                  {field.hint && <span className="field-hint">{field.hint}</span>}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <PlusCircle size={17} />
              <span>{submitting ? 'Saving Food...' : 'Add Food Item'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

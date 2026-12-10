import axiosClient from './axiosClient';

/**
 * GET /foods
 */
export async function getAllFoods() {
  const res = await axiosClient.get('/foods');
  return Array.isArray(res.data) ? res.data : [];
}

/**
 * GET /foods/:name
 */
export async function searchFoodsByName(name) {
  const res = await axiosClient.get(`/foods/${encodeURIComponent(name.trim())}`);
  return Array.isArray(res.data) ? res.data : [];
}

/**
 * POST /addfood (Admin only)
 * Explicitly coerces all numeric foodSchema fields (including servingUnit) to Number.
 */
export async function addNewFood(payload) {
  const body = {
    name: String(payload.name).trim(),
    category: payload.category,
    image: String(payload.image).trim(),
    servingSize: Number(payload.servingSize),
    servingUnit: Number(payload.servingUnit),
    calories: Number(payload.calories),
    protein: Number(payload.protein),
    carbs: Number(payload.carbs),
    fats: Number(payload.fats),
    fiber: Number(payload.fiber),
    sugar: Number(payload.sugar),
    saturatedFat: Number(payload.saturatedFat),
    cholesterol: Number(payload.cholesterol),
    sodium: Number(payload.sodium),
    potassium: Number(payload.potassium),
    vitaminC: Number(payload.vitaminC),
    calcium: Number(payload.calcium),
    iron: Number(payload.iron),
    foodType: payload.foodType,
  };
  const res = await axiosClient.post('/addfood', body);
  return res.data;
}

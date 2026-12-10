const NUTRIENT_KEYS = [
  'calories',
  'protein',
  'carbs',
  'fats',
  'fiber',
  'sugar',
  'saturatedFat',
  'cholesterol',
  'sodium',
  'potassium',
  'vitaminC',
  'calcium',
  'iron',
];

/**
 * Computes multiplier for a tracked entry based on quantity string and food.servingSize.
 * trackSchema stores `quantity` as String; if a numeric string like "150" is stored and
 * food.servingSize is 100, multiplier = 1.5. Falls back to 1 if unparseable or servingSize <= 0.
 */
export function getQuantityMultiplier(quantity, servingSize) {
  const parsedQty = parseFloat(quantity);
  if (!Number.isFinite(parsedQty) || parsedQty <= 0) return 0;
  const baseServing = Number(servingSize);
  if (!Number.isFinite(baseServing) || baseServing <= 0) return 1;
  return parsedQty / baseServing;
}

/**
 * Scales a single food item's nutrients by quantity / servingSize.
 */
export function computeEntryNutrition(entry) {
  const food = entry?.foodId;
  const result = {};
  for (const key of NUTRIENT_KEYS) {
    result[key] = 0;
  }
  if (!food || typeof food !== 'object') return result;

  const multiplier = getQuantityMultiplier(entry.quantity, food.servingSize);
  for (const key of NUTRIENT_KEYS) {
    const val = Number(food[key]) || 0;
    result[key] = val * multiplier;
  }
  return result;
}

/**
 * Aggregates all tracked entries for a day into total nutrient values.
 */
export function aggregateDailyNutrition(entries = []) {
  const totals = {};
  for (const key of NUTRIENT_KEYS) {
    totals[key] = 0;
  }

  for (const entry of entries) {
    const scaled = computeEntryNutrition(entry);
    for (const key of NUTRIENT_KEYS) {
      totals[key] += scaled[key];
    }
  }

  return totals;
}

export function roundNutrient(value, decimals = 1) {
  const num = Number(value) || 0;
  return Number(num.toFixed(decimals));
}

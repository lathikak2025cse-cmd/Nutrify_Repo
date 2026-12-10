import { roundNutrient } from '../../utils/nutritionCalc';

export default function MicroNutrientTable({ totals }) {
  const rows = [
    ['Sugar', roundNutrient(totals.sugar), 'g'],
    ['Saturated Fat', roundNutrient(totals.saturatedFat), 'g'],
    ['Cholesterol', roundNutrient(totals.cholesterol), 'mg'],
    ['Sodium', roundNutrient(totals.sodium), 'mg'],
    ['Potassium', roundNutrient(totals.potassium), 'mg'],
    ['Vitamin C', roundNutrient(totals.vitaminC), 'mg'],
    ['Calcium', roundNutrient(totals.calcium), 'mg'],
    ['Iron', roundNutrient(totals.iron), 'mg'],
  ];

  return (
    <div className="card card-pad">
      <h2 style={{ fontSize: '1.15rem', marginBottom: '4px' }}>Micronutrients &amp; Details</h2>
      <p className="field-hint" style={{ marginBottom: '12px' }}>
        Aggregated from all foods tracked on this date
      </p>

      <table className="micro-table">
        <thead>
          <tr>
            <th>Nutrient</th>
            <th>Daily Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, val, unit]) => (
            <tr key={label}>
              <td>{label}</td>
              <td>
                <strong>
                  {val} {unit}
                </strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

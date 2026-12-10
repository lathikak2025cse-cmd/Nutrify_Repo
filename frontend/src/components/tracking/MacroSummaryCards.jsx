import { Beef, Droplet, Flame, Wheat, Leaf } from 'lucide-react';
import { roundNutrient } from '../../utils/nutritionCalc';

export default function MacroSummaryCards({ totals }) {
  const cards = [
    {
      label: 'Calories',
      value: roundNutrient(totals.calories, 0),
      unit: 'kcal',
      icon: Flame,
      color: '#ea580c',
    },
    {
      label: 'Protein',
      value: roundNutrient(totals.protein),
      unit: 'g',
      icon: Beef,
      color: '#15803d',
    },
    {
      label: 'Carbs',
      value: roundNutrient(totals.carbs),
      unit: 'g',
      icon: Wheat,
      color: '#d97706',
    },
    {
      label: 'Fats',
      value: roundNutrient(totals.fats),
      unit: 'g',
      icon: Droplet,
      color: '#0284c7',
    },
    {
      label: 'Fiber',
      value: roundNutrient(totals.fiber),
      unit: 'g',
      icon: Leaf,
      color: '#0f766e',
    },
  ];

  return (
    <section className="macro-grid" aria-label="Daily macronutrient totals">
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <div className="macro-card" key={item.label}>
            <div className="macro-label">
              <span>{item.label}</span>
              <Icon size={17} color={item.color} />
            </div>
            <div className="macro-value">
              {item.value}
              <span className="macro-unit">{item.unit}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
}

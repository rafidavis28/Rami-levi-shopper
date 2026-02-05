import React from 'react';
import { MealSlot } from '../types';
import { MOCK_RECIPES } from '../data';
import { RecipeCard } from '../components/RecipeCard';
import { UserPreferences } from '../types';

interface MealPlannerProps {
  plan: MealSlot[];
  onRegenerateSlot: (day: string, type: 'lunch' | 'dinner') => void;
  prefs: UserPreferences;
}

export const MealPlanner: React.FC<MealPlannerProps> = ({ plan, onRegenerateSlot, prefs }) => {
  const getRecipe = (id: string | null) => MOCK_RECIPES.find(r => r.id === id) || null;
  
  // Separate by type
  const lunches = plan.filter(s => s.type === 'lunch');
  const dinners = plan.filter(s => s.type === 'dinner');

  if (plan.length === 0) {
      return <div className="text-center p-10 text-gray-500">No plan generated yet. Go to Settings.</div>
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Your Weekly Menu</h2>
      </div>

      {lunches.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-gray-600 mb-4 uppercase tracking-wider">Lunches ({lunches.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {lunches.map((slot, idx) => (
                    <RecipeCard 
                        key={idx}
                        recipe={getRecipe(slot.recipeId)}
                        type="lunch"
                        onRefresh={() => onRegenerateSlot(slot.day, 'lunch')}
                    />
                ))}
            </div>
          </div>
      )}

      {dinners.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-gray-600 mb-4 uppercase tracking-wider">Dinners ({dinners.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {dinners.map((slot, idx) => (
                    <RecipeCard 
                        key={idx}
                        recipe={getRecipe(slot.recipeId)}
                        type="dinner"
                        onRefresh={() => onRegenerateSlot(slot.day, 'dinner')}
                    />
                ))}
            </div>
          </div>
      )}
    </div>
  );
};
import React, { useState } from 'react';
import { Recipe } from '../types';
import { MOCK_PRODUCTS } from '../data';
import { Clock, Users, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe | null;
  type: 'lunch' | 'dinner';
  onRefresh: () => void;
}

const getRecipeEmoji = (recipe: Recipe): string => {
  const name = recipe.name.toLowerCase();
  const tags = (recipe.tags || []).map(t => t.toLowerCase());
  
  if (name.includes('chicken') || tags.includes('chicken')) return '🍗';
  if (name.includes('beef') || name.includes('burger') || name.includes('meat') || name.includes('kebab') || tags.includes('meat') || name.includes('steak') || name.includes('sausage')) return '🥩';
  if (name.includes('fish') || name.includes('salmon') || name.includes('tuna') || name.includes('tilapia') || name.includes('sushi')) return '🐟';
  if (name.includes('pizza')) return '🍕';
  if (name.includes('pasta') || name.includes('spaghetti') || name.includes('macaroni') || name.includes('gnocchi') || name.includes('noodle')) return '🍝';
  if (name.includes('soup') || name.includes('stew') || name.includes('curry')) return '🍲';
  if (name.includes('salad') || name.includes('coleslaw')) return '🥗';
  if (name.includes('rice') || name.includes('risotto') || name.includes('majadra') || name.includes('couscous') || name.includes('ptitim')) return '🍚';
  if (name.includes('egg') || name.includes('shakshuka') || name.includes('omelet') || name.includes('fritter')) return '🍳';
  if (name.includes('sandwich') || name.includes('toast') || name.includes('pita') || name.includes('taco') || name.includes('tortilla')) return '🥪';
  if (name.includes('quiche') || name.includes('pie') || name.includes('gratin')) return '🥧';
  if (name.includes('schnitzel')) return '🥘';
  if (name.includes('falafel')) return '🧆';
  if (name.includes('hummus')) return '🥣';
  
  if (recipe.category === 'dairy') return '🧀';
  if (recipe.category === 'meat') return '🍖';
  return '🥗';
};

const getCategoryColor = (category: string) => {
    switch(category) {
        case 'meat': return 'bg-red-50 text-red-600 border-red-100';
        case 'dairy': return 'bg-blue-50 text-blue-600 border-blue-100';
        default: return 'bg-green-50 text-green-600 border-green-100';
    }
};

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, type, onRefresh }) => {
  const [showIngredients, setShowIngredients] = useState(false);

  if (!recipe) return (
    <div className="h-full bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center p-4 min-h-[160px]">
      <span className="text-gray-400 text-sm">No meal planned</span>
    </div>
  );

  const emoji = getRecipeEmoji(recipe);
  const colorClass = getCategoryColor(recipe.category);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full">
      {/* Header with Emoji */}
      <div className={`h-24 w-full relative shrink-0 flex items-center justify-center text-5xl ${colorClass}`}>
        {emoji}
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-gray-700 shadow-sm">
          {type}
        </div>
        <button 
            onClick={(e) => { e.stopPropagation(); onRefresh(); }}
            className="absolute top-2 left-2 p-1.5 bg-white/90 rounded-full text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity hover:text-blue-600 shadow-sm"
            title="Swap Recipe"
        >
            <RefreshCw size={14} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
            <h4 className="font-bold text-gray-800 text-sm leading-tight line-clamp-2">{recipe.name}</h4>
        </div>
        
        <div className="flex items-center space-x-4 text-gray-500 text-xs mt-1 mb-3">
          <div className="flex items-center">
            <Clock size={12} className="mr-1" />
            {recipe.prepTime}m
          </div>
          <div className="flex items-center">
            <Users size={12} className="mr-1" />
            {recipe.servings} ppl
          </div>
        </div>

        <div className="mt-auto">
            <button 
                onClick={() => setShowIngredients(!showIngredients)}
                className="w-full flex items-center justify-between text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 p-2 rounded transition-colors"
            >
                <span className="font-medium">Ingredients ({recipe.ingredients.length})</span>
                {showIngredients ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
            </button>
            
            {showIngredients && (
                <div className="mt-2 text-xs text-gray-600 space-y-1 bg-gray-50 p-2 rounded max-h-32 overflow-y-auto">
                    {recipe.ingredients.map((ing, idx) => {
                        const product = MOCK_PRODUCTS.find(p => p.id === ing.productId);
                        return (
                            <div key={idx} className="flex justify-between">
                                <span className="truncate mr-2">{product?.nameEnglish || 'Unknown'}</span>
                                <span className="text-gray-400 whitespace-nowrap">{ing.quantity} {ing.unit}</span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
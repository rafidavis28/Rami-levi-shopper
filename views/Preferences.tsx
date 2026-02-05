import React, { useState } from 'react';
import { UserPreferences, Product } from '../types';
import { Save, Users, Utensils, Ban, Package, ThumbsDown, Search, X } from 'lucide-react';
import { MOCK_PRODUCTS } from '../data';

interface PreferencesProps {
  prefs: UserPreferences;
  onUpdate: (newPrefs: UserPreferences) => void;
  onGenerate: () => void;
}

export const Preferences: React.FC<PreferencesProps> = ({ prefs, onUpdate, onGenerate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Get pantry candidates (staples like Pantry, Spices, etc. - simplified for mock)
  const pantryCandidates = MOCK_PRODUCTS.filter(p => ['Pantry', 'Spices'].includes(p.category) || p.price < 15);

  const handleChange = (field: keyof UserPreferences, value: any) => {
    onUpdate({ ...prefs, [field]: value });
  };

  const handleMealCountChange = (type: 'lunch' | 'dinner', delta: number) => {
    const current = prefs.mealsPerWeek[type];
    const next = Math.max(0, Math.min(7, current + delta));
    onUpdate({
      ...prefs,
      mealsPerWeek: { ...prefs.mealsPerWeek, [type]: next }
    });
  };

  const togglePantryItem = (id: string) => {
      const current = new Set(prefs.pantry);
      if (current.has(id)) {
          current.delete(id);
      } else {
          current.add(id);
      }
      onUpdate({ ...prefs, pantry: Array.from(current) });
  };

  const addDislike = (id: string) => {
      const current = new Set(prefs.dislikes);
      current.add(id);
      onUpdate({ ...prefs, dislikes: Array.from(current) });
      setSearchTerm('');
  };

  const removeDislike = (id: string) => {
      const current = new Set(prefs.dislikes);
      current.delete(id);
      onUpdate({ ...prefs, dislikes: Array.from(current) });
  };

  // Improved Search: Includes category matching
  const searchResults = searchTerm.length > 1 
  ? MOCK_PRODUCTS.filter(p => 
      (p.nameEnglish.toLowerCase().includes(searchTerm.toLowerCase()) || 
       p.nameHebrew.includes(searchTerm) ||
       p.category.toLowerCase().includes(searchTerm.toLowerCase())) &&
      !prefs.dislikes.includes(p.id)
    ).slice(0, 6)
  : [];

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in pb-12">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <Utensils className="mr-2 text-blue-600" /> Plan Settings
        </h2>

        {/* Household Size */}
        <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">Household Size</label>
            <div className="flex items-center space-x-4">
                <Users className="text-gray-400" />
                <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    value={prefs.peopleCount}
                    onChange={(e) => handleChange('peopleCount', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="font-bold text-gray-800 w-8 text-center">{prefs.peopleCount}</span>
            </div>
        </div>

        {/* Budget */}
        <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">Weekly Budget (NIS)</label>
            <div className="flex items-center">
                <span className="text-gray-500 mr-2">₪</span>
                <input 
                    type="number" 
                    value={prefs.budget}
                    onChange={(e) => handleChange('budget', parseInt(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>
        </div>

        {/* Meals Needed */}
        <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">Meals to Plan</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                    <span className="text-gray-600">Lunches</span>
                    <div className="flex items-center space-x-3">
                        <button onClick={() => handleMealCountChange('lunch', -1)} className="w-8 h-8 rounded-full bg-white shadow text-gray-600 font-bold hover:bg-gray-100">-</button>
                        <span className="w-4 text-center font-bold">{prefs.mealsPerWeek.lunch}</span>
                        <button onClick={() => handleMealCountChange('lunch', 1)} className="w-8 h-8 rounded-full bg-white shadow text-gray-600 font-bold hover:bg-gray-100">+</button>
                    </div>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                    <span className="text-gray-600">Dinners</span>
                    <div className="flex items-center space-x-3">
                        <button onClick={() => handleMealCountChange('dinner', -1)} className="w-8 h-8 rounded-full bg-white shadow text-gray-600 font-bold hover:bg-gray-100">-</button>
                        <span className="w-4 text-center font-bold">{prefs.mealsPerWeek.dinner}</span>
                        <button onClick={() => handleMealCountChange('dinner', 1)} className="w-8 h-8 rounded-full bg-white shadow text-gray-600 font-bold hover:bg-gray-100">+</button>
                    </div>
                </div>
            </div>
        </div>

        {/* Dislikes Section (Search) */}
        <div className="mb-8">
             <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
                <ThumbsDown className="mr-2" size={16}/> I Don't Like...
             </label>
             
             <div className="relative mb-3">
                <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search ingredients to exclude (e.g. Fish, Mushrooms)..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                 {searchResults.length > 0 && (
                    <div className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-lg border border-gray-100 mt-1 z-20">
                        {searchResults.map(p => (
                            <button 
                                key={p.id}
                                onClick={() => addDislike(p.id)}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm flex justify-between items-center"
                            >
                                <span>{p.nameEnglish} <span className="text-gray-400 text-xs ml-1">({p.category})</span></span>
                            </button>
                        ))}
                    </div>
                 )}
             </div>

             <div className="flex flex-wrap gap-2">
                 {prefs.dislikes.map(id => {
                     const prod = MOCK_PRODUCTS.find(p => p.id === id);
                     return (
                         <span key={id} className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-medium flex items-center border border-red-100">
                             {prod?.nameEnglish}
                             <button onClick={() => removeDislike(id)} className="ml-2 hover:text-red-900"><X size={12}/></button>
                         </span>
                     );
                 })}
             </div>
        </div>

        {/* Pantry Section */}
        <div className="mb-8">
             <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
                <Package className="mr-2" size={16}/> My Pantry Staples (I already have...)
             </label>
             <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-40 overflow-y-auto">
                 {pantryCandidates.map(p => (
                     <button
                        key={p.id}
                        onClick={() => togglePantryItem(p.id)}
                        className={`text-xs p-2 rounded-lg border text-left transition-colors ${
                            prefs.pantry.includes(p.id) 
                            ? 'bg-blue-50 border-blue-200 text-blue-700 font-medium' 
                            : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                        }`}
                     >
                        {p.nameEnglish}
                     </button>
                 ))}
             </div>
        </div>

        <button 
            onClick={onGenerate}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
        >
            <Save className="mr-2" /> Save & Generate Menu
        </button>
      </div>
    </div>
  );
};
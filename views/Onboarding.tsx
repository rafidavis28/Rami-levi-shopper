import React, { useState } from 'react';
import { UserPreferences, Product } from '../types';
import { MOCK_PRODUCTS } from '../data';
import { ChefHat, Users, ThumbsDown, ArrowRight, Check, Search, Calendar, Minus, Plus, X, Tag } from 'lucide-react';
import { formatCurrency } from '../services/engine';

interface OnboardingProps {
  initialPrefs: UserPreferences;
  onComplete: (prefs: UserPreferences) => void;
  products: Product[];
  onUpdateProduct: (id: string, newPrice: number | undefined) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ initialPrefs, onComplete, products, onUpdateProduct }) => {
  const [step, setStep] = useState(1);
  const [prefs, setPrefs] = useState<UserPreferences>(initialPrefs);
  const [searchTerm, setSearchTerm] = useState('');

  // Deal step state
  const [dealSearch, setDealSearch] = useState('');
  const [editDealId, setEditDealId] = useState<string | null>(null);
  const [dealPrice, setDealPrice] = useState('');

  const handleNext = () => setStep(step + 1);
  
  const addDislike = (id: string) => {
    const current = new Set(prefs.dislikes);
    current.add(id);
    setPrefs({ ...prefs, dislikes: Array.from(current) });
    setSearchTerm('');
  };

  const removeDislike = (id: string) => {
    const current = new Set(prefs.dislikes);
    current.delete(id);
    setPrefs({ ...prefs, dislikes: Array.from(current) });
  };

  const updateMealCount = (type: 'lunch' | 'dinner', delta: number) => {
    const newVal = Math.max(0, Math.min(7, prefs.mealsPerWeek[type] + delta));
    setPrefs({
        ...prefs,
        mealsPerWeek: { ...prefs.mealsPerWeek, [type]: newVal }
    });
  };

  const saveDeal = (id: string) => {
      const price = parseFloat(dealPrice);
      if (!isNaN(price) && price > 0) {
          onUpdateProduct(id, price);
      } else {
          onUpdateProduct(id, undefined); // reset if invalid or cleared
      }
      setEditDealId(null);
      setDealSearch('');
  };

  const finish = () => {
      onComplete({ ...prefs, hasCompletedOnboarding: true });
  };

  // Dislike Search Results
  const searchResults = searchTerm.length > 1 
    ? MOCK_PRODUCTS.filter(p => 
        (p.nameEnglish.toLowerCase().includes(searchTerm.toLowerCase()) || 
         p.nameHebrew.includes(searchTerm) || 
         p.category.toLowerCase().includes(searchTerm.toLowerCase())) &&
        !prefs.dislikes.includes(p.id)
      ).slice(0, 6)
    : [];

  // Deal Search Results
  const dealResults = dealSearch.length > 1
    ? products.filter(p => 
        p.nameEnglish.toLowerCase().includes(dealSearch.toLowerCase()) || 
        p.nameHebrew.includes(dealSearch)
      ).slice(0, 5)
    : [];
    
  // Get active deals for display
  const activeDeals = products.filter(p => p.isOnSale);

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white max-w-lg w-full rounded-2xl shadow-xl p-8 animate-fade-in relative overflow-visible">
        
        {/* Progress Bar */}
        <div className="flex space-x-2 mb-8 relative z-10">
            <div className={`h-2 flex-1 rounded-full transition-colors ${step >= 1 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`h-2 flex-1 rounded-full transition-colors ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`h-2 flex-1 rounded-full transition-colors ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`h-2 flex-1 rounded-full transition-colors ${step >= 4 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
        </div>

        {/* Step 1: Basics */}
        {step === 1 && (
            <div className="space-y-6 animate-fade-in">
                <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Who are we cooking for?</h2>
                    <p className="text-gray-500">We'll adjust ingredient quantities accordingly.</p>
                </div>

                <div className="bg-blue-50 p-6 rounded-xl">
                    <label className="block text-sm font-medium text-blue-800 mb-4 text-center">
                        Household Size: <span className="text-2xl font-bold">{prefs.peopleCount}</span>
                    </label>
                    <input 
                        type="range" 
                        min="1" 
                        max="10" 
                        value={prefs.peopleCount}
                        onChange={(e) => setPrefs({...prefs, peopleCount: parseInt(e.target.value)})}
                        className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-blue-400 mt-2 font-medium">
                        <span>Just me</span>
                        <span>Large Family</span>
                    </div>
                </div>

                <button onClick={handleNext} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                    Next <ArrowRight size={18} className="ml-2" />
                </button>
            </div>
        )}

        {/* Step 2: Meal Counts */}
        {step === 2 && (
            <div className="space-y-6 animate-fade-in">
                 <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">How many meals?</h2>
                    <p className="text-gray-500">Set your planning goals for this week.</p>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <div>
                            <span className="block font-bold text-gray-700">Lunches</span>
                            <span className="text-xs text-gray-500">per week</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button onClick={() => updateMealCount('lunch', -1)} className="w-10 h-10 rounded-full bg-white shadow text-gray-600 flex items-center justify-center hover:bg-gray-100"><Minus size={18}/></button>
                            <span className="w-6 text-center font-bold text-xl">{prefs.mealsPerWeek.lunch}</span>
                            <button onClick={() => updateMealCount('lunch', 1)} className="w-10 h-10 rounded-full bg-white shadow text-gray-600 flex items-center justify-center hover:bg-gray-100"><Plus size={18}/></button>
                        </div>
                    </div>
                    
                    <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <div>
                            <span className="block font-bold text-gray-700">Dinners</span>
                            <span className="text-xs text-gray-500">per week</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button onClick={() => updateMealCount('dinner', -1)} className="w-10 h-10 rounded-full bg-white shadow text-gray-600 flex items-center justify-center hover:bg-gray-100"><Minus size={18}/></button>
                            <span className="w-6 text-center font-bold text-xl">{prefs.mealsPerWeek.dinner}</span>
                            <button onClick={() => updateMealCount('dinner', 1)} className="w-10 h-10 rounded-full bg-white shadow text-gray-600 flex items-center justify-center hover:bg-gray-100"><Plus size={18}/></button>
                        </div>
                    </div>
                </div>

                <button onClick={handleNext} className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold flex items-center justify-center hover:bg-purple-700 transition-colors shadow-lg shadow-purple-200">
                    Next <ArrowRight size={18} className="ml-2" />
                </button>
            </div>
        )}

        {/* Step 3: Dislikes (Search Based) */}
        {step === 3 && (
            <div className="space-y-6 animate-fade-in">
                 <div className="text-center">
                    <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ThumbsDown size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Anything you don't eat?</h2>
                    <p className="text-gray-500">Type a product or category (e.g., "Fish", "Mushrooms").</p>
                </div>

                <div className="relative">
                    <div className="relative">
                        <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
                        <input 
                            type="text" 
                            placeholder="e.g., Fish, Eggplant..." 
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    {searchResults.length > 0 && (
                        <div className="absolute top-full left-0 right-0 bg-white shadow-xl rounded-xl border border-gray-100 mt-2 z-20 max-h-48 overflow-y-auto">
                            {searchResults.map(p => (
                                <button 
                                    key={p.id}
                                    onClick={() => addDislike(p.id)}
                                    className="w-full text-left px-4 py-3 hover:bg-gray-50 flex justify-between items-center border-b border-gray-50 last:border-0"
                                >
                                    <div>
                                        <div className="font-medium text-gray-800">{p.nameEnglish}</div>
                                        <div className="text-xs text-gray-500">{p.category}</div>
                                    </div>
                                    <span className="text-xs text-gray-400">{p.nameHebrew}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="min-h-[60px]">
                    {prefs.dislikes.length === 0 ? (
                        <div className="text-center text-gray-400 text-sm py-2">No exclusions selected</div>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {prefs.dislikes.map(id => {
                                const prod = MOCK_PRODUCTS.find(p => p.id === id);
                                return (
                                    <span key={id} className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm font-medium flex items-center border border-red-100">
                                        {prod?.nameEnglish}
                                        <button onClick={() => removeDislike(id)} className="ml-2 hover:text-red-900"><X size={14}/></button>
                                    </span>
                                );
                            })}
                        </div>
                    )}
                </div>

                <button onClick={handleNext} className="w-full py-3 bg-red-600 text-white rounded-xl font-bold flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg shadow-red-200">
                    Next <ArrowRight size={18} className="ml-2" />
                </button>
            </div>
        )}

        {/* Step 4: Special Deals */}
        {step === 4 && (
            <div className="space-y-6 animate-fade-in">
                <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Tag size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Any Store Specials?</h2>
                    <p className="text-gray-500">Tell us what's on sale, and we'll build your menu around it!</p>
                </div>

                <div className="relative">
                    <div className="relative">
                        <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
                        <input 
                            type="text" 
                            placeholder="Find product (e.g. Chicken)..." 
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                            value={dealSearch}
                            onChange={(e) => setDealSearch(e.target.value)}
                        />
                    </div>
                    
                    {dealResults.length > 0 && (
                        <div className="absolute top-full left-0 right-0 bg-white shadow-xl rounded-xl border border-gray-100 mt-2 z-20 max-h-48 overflow-y-auto">
                            {dealResults.map(p => (
                                <div key={p.id} className="px-4 py-3 hover:bg-gray-50 flex justify-between items-center border-b border-gray-50 last:border-0">
                                    <div className="flex-1">
                                        <div className="font-medium text-gray-800">{p.nameEnglish}</div>
                                        <div className="text-xs text-gray-500">Normal: {formatCurrency(p.price)}/{p.unit}</div>
                                    </div>
                                    {editDealId === p.id ? (
                                        <div className="flex items-center space-x-2">
                                            <input 
                                                autoFocus
                                                type="number" 
                                                className="w-20 p-1 border rounded text-right"
                                                placeholder="Price"
                                                value={dealPrice}
                                                onChange={(e) => setDealPrice(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && saveDeal(p.id)}
                                            />
                                            <button onClick={() => saveDeal(p.id)} className="text-green-600 font-bold px-2">OK</button>
                                        </div>
                                    ) : (
                                        <button 
                                            onClick={() => { setEditDealId(p.id); setDealPrice(''); }}
                                            className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium"
                                        >
                                            Add Deal
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Active Deals Summary */}
                <div className="min-h-[80px] bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">My Deals</h4>
                    {activeDeals.length === 0 ? (
                        <p className="text-sm text-gray-400 italic">No deals added yet. We'll use standard prices.</p>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {activeDeals.map(p => (
                                <div key={p.id} className="bg-white border border-green-200 text-green-800 pl-3 pr-2 py-1 rounded-lg text-sm flex items-center shadow-sm">
                                    <span className="font-medium mr-2">{p.nameEnglish}</span>
                                    <span className="bg-green-100 px-1.5 rounded text-xs font-bold mr-2">
                                        {formatCurrency(p.salePrice || 0)}
                                    </span>
                                    <button 
                                        onClick={() => onUpdateProduct(p.id, undefined)}
                                        className="text-gray-400 hover:text-red-500"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <button onClick={finish} className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center hover:bg-black transition-colors shadow-lg">
                    Generate Optimized Menu <ChefHat size={18} className="ml-2" />
                </button>
            </div>
        )}

      </div>
    </div>
  );
};
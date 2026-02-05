import { useState, useEffect } from 'react';
import { LayoutDashboard, ShoppingCart, Calendar, Settings, ChefHat, Tag } from 'lucide-react';
import { MealSlot, UserPreferences, ShoppingItem, Product } from './types';
import { generateWeeklyPlan, calculateShoppingList } from './services/engine';
import { MOCK_RECIPES, MOCK_PRODUCTS } from './data';
import { Dashboard } from './views/Dashboard';
import { MealPlanner } from './views/MealPlanner';
import { ShoppingList } from './views/ShoppingList';
import { Preferences } from './views/Preferences';
import { SpecialOffers } from './views/SpecialOffers';
import { Onboarding } from './views/Onboarding';

type View = 'dashboard' | 'planner' | 'shopping' | 'settings' | 'offers';

const DEFAULT_PREFS: UserPreferences = {
    hasCompletedOnboarding: false,
    kashrut: 'kosher',
    peopleCount: 4,
    budget: 600,
    dietary: {
        vegetarian: false,
        glutenFree: false
    },
    mealsPerWeek: {
        lunch: 5,
        dinner: 5
    },
    pantry: [],
    dislikes: []
};

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  
  // Lifted Product State (so we can edit prices)
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);

  // Initialize state from local storage or default
  const [prefs, setPrefs] = useState<UserPreferences>(() => {
    try {
        const saved = localStorage.getItem('ramiLevyPrefs');
        return saved ? JSON.parse(saved) : DEFAULT_PREFS;
    } catch (e) {
        return DEFAULT_PREFS;
    }
  });

  const [mealPlan, setMealPlan] = useState<MealSlot[]>(() => {
      try {
          const saved = localStorage.getItem('ramiLevyPlan');
          return saved ? JSON.parse(saved) : [];
      } catch (e) {
          return [];
      }
  });

  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [totalCost, setTotalCost] = useState(0);

  // Save prefs to local storage whenever they change
  useEffect(() => {
      localStorage.setItem('ramiLevyPrefs', JSON.stringify(prefs));
  }, [prefs]);

  // Save meal plan to local storage
  useEffect(() => {
      localStorage.setItem('ramiLevyPlan', JSON.stringify(mealPlan));
  }, [mealPlan]);

  // Initial Shopping List Calc
  useEffect(() => {
    if (mealPlan.length > 0) {
        calculateAndSetShoppingList(mealPlan);
    }
  }, [mealPlan, prefs, products]);

  const calculateAndSetShoppingList = (plan: MealSlot[]) => {
        const list = calculateShoppingList(plan, prefs, products);
        setShoppingList(list);
        
        // Calculate Cost (Excluding pantry items)
        const cost = list.reduce((sum: number, item: ShoppingItem) => {
            return item.inPantry ? sum : sum + item.estimatedCost;
        }, 0);
        
        setTotalCost(cost);
  };

  // Generate logic wrapped in function
  const handleGeneratePlan = () => {
      const plan = generateWeeklyPlan(prefs, products);
      setMealPlan(plan);
      setCurrentView('dashboard');
  };

  const handleOnboardingComplete = (newPrefs: UserPreferences) => {
      setPrefs(newPrefs);
      // Immediately generate a plan based on onboarding data AND current products (which might have new prices)
      const plan = generateWeeklyPlan(newPrefs, products);
      setMealPlan(plan);
      setCurrentView('dashboard');
  };

  // Handle toggling pantry items from the shopping list view
  const handleTogglePantryItem = (productId: string) => {
      const currentPantry = new Set(prefs.pantry);
      if (currentPantry.has(productId)) {
          currentPantry.delete(productId);
      } else {
          currentPantry.add(productId);
      }
      setPrefs({ ...prefs, pantry: Array.from(currentPantry) });
  };

  const handleRegenerateSlot = (day: string, type: 'lunch' | 'dinner') => {
    const newPlan = mealPlan.map(slot => {
      if (slot.day === day && slot.type === type) {
        let newRecipe = MOCK_RECIPES[Math.floor(Math.random() * MOCK_RECIPES.length)];
        // Simple ensure different logic
        while (newRecipe.id === slot.recipeId) {
             newRecipe = MOCK_RECIPES[Math.floor(Math.random() * MOCK_RECIPES.length)];
        }
        return { ...slot, recipeId: newRecipe.id };
      }
      return slot;
    });
    setMealPlan(newPlan);
  };

  const handleUpdateProductPrice = (id: string, newPrice: number | undefined) => {
      setProducts(current => current.map(p => {
          if (p.id === id) {
              return {
                  ...p,
                  isOnSale: newPrice !== undefined,
                  salePrice: newPrice
              };
          }
          return p;
      }));
  };

  const NavButton = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors mb-1 ${
        currentView === view
          ? 'bg-blue-50 text-blue-600 font-medium'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">
      
      {/* Onboarding Overlay */}
      {!prefs.hasCompletedOnboarding && (
          <Onboarding 
            initialPrefs={prefs} 
            onComplete={handleOnboardingComplete} 
            products={products}
            onUpdateProduct={handleUpdateProductPrice}
          />
      )}

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <div className="bg-red-600 p-2 rounded-lg text-white">
                <ChefHat size={24} />
            </div>
            <div>
                <h1 className="text-lg font-bold leading-none text-gray-800">Rami Levy</h1>
                <p className="text-xs text-gray-400 font-medium tracking-wide">SMART PLANNER</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4">
          <NavButton view="settings" icon={Settings} label="Preferences" />
          <NavButton view="offers" icon={Tag} label="Special Offers" />
          <div className="my-2 border-t border-gray-100"></div>
          <NavButton view="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavButton view="planner" icon={Calendar} label="Meal Plan" />
          <NavButton view="shopping" icon={ShoppingCart} label="Shopping List" />
        </nav>
        <div className="p-4 border-t border-gray-100">
             <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 uppercase font-bold mb-2">My Budget</p>
                <div className="flex justify-between items-end">
                    <span className="text-sm font-medium text-gray-600">Limit:</span>
                    <span className="font-bold text-gray-800">{prefs.budget} ₪</span>
                </div>
                 <div className="w-full bg-gray-200 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div 
                        className={`h-full rounded-full ${totalCost > prefs.budget ? 'bg-red-500' : 'bg-green-500'}`} 
                        style={{ width: `${Math.min((totalCost / prefs.budget) * 100, 100)}%` }}
                    ></div>
                 </div>
             </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <div className="md:hidden bg-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-10">
            <h1 className="font-bold text-gray-800">Rami Levy Planner</h1>
            <div className="flex space-x-1">
                 <button onClick={() => setCurrentView('settings')} className="p-2 bg-gray-100 rounded-md"><Settings size={18}/></button>
                 <button onClick={() => setCurrentView('dashboard')} className="p-2 bg-gray-100 rounded-md"><LayoutDashboard size={18}/></button>
                 <button onClick={() => setCurrentView('shopping')} className="p-2 bg-gray-100 rounded-md"><ShoppingCart size={18}/></button>
            </div>
        </div>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {currentView === 'dashboard' && (
            <Dashboard 
              totalCost={totalCost} 
              shoppingList={shoppingList} 
              plan={mealPlan} 
              prefs={prefs}
              onNavigate={setCurrentView}
            />
          )}
          {currentView === 'planner' && (
            <MealPlanner 
              plan={mealPlan}
              onRegenerateSlot={handleRegenerateSlot}
              prefs={prefs}
            />
          )}
          {currentView === 'shopping' && (
            <ShoppingList 
                items={shoppingList} 
                onTogglePantry={handleTogglePantryItem}
            />
          )}
          {currentView === 'settings' && (
             <Preferences 
                prefs={prefs} 
                onUpdate={setPrefs}
                onGenerate={handleGeneratePlan}
             />
          )}
          {currentView === 'offers' && (
             <SpecialOffers 
                products={products}
                onUpdateProduct={handleUpdateProductPrice}
             />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
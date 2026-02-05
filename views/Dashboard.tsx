import React from 'react';
import { ShoppingItem, UserPreferences, MealSlot } from '../types';
import { formatCurrency } from '../services/engine';
import { StatCard } from '../components/StatCard';
import { Wallet, ShoppingCart, Calendar, Tag } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  totalCost: number;
  shoppingList: ShoppingItem[];
  plan: MealSlot[];
  prefs: UserPreferences;
  onNavigate: (view: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ totalCost, shoppingList, plan, prefs, onNavigate }) => {
  // Aggregate cost by category for the chart
  // Only include items NOT in pantry for the visual breakdown
  const itemsToBuy = shoppingList.filter(i => !i.inPantry);
  
  const categoryData = itemsToBuy.reduce((acc, item) => {
    const existing = acc.find(x => x.name === item.category);
    if (existing) {
      existing.value += item.estimatedCost;
    } else {
      acc.push({ name: item.category, value: item.estimatedCost });
    }
    return acc;
  }, [] as { name: string, value: number }[]);

  const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6'];

  if (plan.length === 0) {
      return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-fade-in">
              <div className="bg-blue-100 p-6 rounded-full text-blue-600 mb-4">
                  <Calendar size={48} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Welcome to your Meal Planner</h2>
              <p className="text-gray-500 max-w-md">Let's start by setting up your preferences for the upcoming week.</p>
              <button 
                onClick={() => onNavigate('settings')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold shadow hover:bg-blue-700 transition-colors"
              >
                  Create My Plan
              </button>
          </div>
      )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6 flex justify-between items-end">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Weekly Overview</h2>
            <p className="text-gray-500 text-sm">Optimized for {prefs.peopleCount} people • {prefs.mealsPerWeek.lunch + prefs.mealsPerWeek.dinner} Meals</p>
        </div>
        {totalCost > prefs.budget && (
            <div className="text-red-500 text-sm font-bold bg-red-50 px-3 py-1 rounded-full border border-red-200">
                Over Budget by {formatCurrency(totalCost - prefs.budget)}
            </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div onClick={() => onNavigate('shopping')} className="cursor-pointer transition-transform hover:scale-[1.02]">
            <StatCard 
            label="Estimated Cost" 
            value={formatCurrency(totalCost)} 
            subtext={`Click for breakdown`}
            icon={Wallet} 
            color={totalCost > prefs.budget ? "bg-red-500" : "bg-emerald-500"} 
            />
        </div>
        
        <div onClick={() => onNavigate('shopping')} className="cursor-pointer transition-transform hover:scale-[1.02]">
            <StatCard 
            label="Items to Buy" 
            value={itemsToBuy.length.toString()} 
            subtext={`${shoppingList.length - itemsToBuy.length} in pantry`}
            icon={ShoppingCart} 
            color="bg-orange-500" 
            />
        </div>
        
        <div onClick={() => onNavigate('planner')} className="cursor-pointer transition-transform hover:scale-[1.02]">
            <StatCard 
            label="Meals Planned" 
            value={plan.length.toString()} 
            subtext={`${prefs.mealsPerWeek.lunch} Lunch, ${prefs.mealsPerWeek.dinner} Dinner`}
            icon={Calendar} 
            color="bg-purple-500" 
            />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-6">Cost Breakdown (Items to Buy)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} />
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
             <button onClick={() => onNavigate('offers')} className="w-full py-3 px-4 bg-purple-50 hover:bg-purple-100 text-left rounded-lg flex items-center transition-colors border border-purple-100">
                <div className="w-8 h-8 rounded-full bg-purple-200 text-purple-700 flex items-center justify-center mr-3">
                    <Tag size={16} />
                </div>
                <div>
                    <span className="block text-sm font-bold text-gray-800">Input Store Specials</span>
                    <span className="text-xs text-gray-500">Update prices to optimize cost</span>
                </div>
             </button>

             <button onClick={() => onNavigate('settings')} className="w-full py-3 px-4 bg-gray-50 hover:bg-gray-100 text-left rounded-lg flex items-center transition-colors">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                    <Calendar size={16} />
                </div>
                <span className="text-sm font-medium text-gray-700">Refine Plan & Regenerate</span>
             </button>
             
             <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                <p className="text-xs text-yellow-800">
                    <span className="font-bold">Optimization:</span> Bulk buying suggestions applied. Pantry items excluded from cost.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import React from 'react';
import { ShoppingItem } from '../types';
import { formatCurrency } from '../services/engine';
import { Tag } from 'lucide-react';

interface ShoppingListProps {
  items: ShoppingItem[];
  onTogglePantry: (productId: string) => void;
}

export const ShoppingList: React.FC<ShoppingListProps> = ({ items, onTogglePantry }) => {
  // Group by category
  const categories = Array.from(new Set(items.map(i => i.category)));
  
  // Calculate specific totals for this view
  const totalCost = items.reduce((sum, item) => item.inPantry ? sum : sum + item.estimatedCost, 0);

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Shopping List</h2>
            <p className="text-gray-500 text-sm mt-1">Quantities rounded up to whole units where applicable.</p>
        </div>
        <div className="bg-emerald-50 px-6 py-3 rounded-xl border border-emerald-100 text-right">
            <p className="text-xs text-emerald-600 font-medium uppercase tracking-wide">To Pay</p>
            <p className="text-2xl font-bold text-emerald-700">{formatCurrency(totalCost)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map(category => (
          <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-fit">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-700">{category}</h3>
              <span className="text-xs bg-white border border-gray-200 px-2 py-0.5 rounded-full text-gray-500">
                {items.filter(i => i.category === category && !i.inPantry).length} to buy
              </span>
            </div>
            <div className="divide-y divide-gray-50">
              {items
                .filter(i => i.category === category)
                .map(item => (
                  <div 
                    key={item.id} 
                    className={`p-4 transition-colors flex items-center group cursor-pointer ${item.inPantry ? 'bg-gray-50 opacity-60' : 'hover:bg-gray-50 bg-white'}`}
                    onClick={() => onTogglePantry(item.id)}
                  >
                    <div className={`w-6 h-6 rounded border mr-4 flex items-center justify-center transition-colors ${item.inPantry ? 'bg-blue-500 border-blue-500 text-white' : 'border-gray-300 bg-white'}`}>
                        {item.inPantry && (
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                         <span className={`font-medium ${item.inPantry ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                            {item.nameEnglish}
                         </span>
                         <span className={`font-mono text-sm ${item.inPantry ? 'text-gray-400 line-through' : 'text-gray-600'}`}>
                            {formatCurrency(item.estimatedCost)}
                         </span>
                      </div>
                      <div className="flex items-center text-xs text-gray-500 mt-0.5">
                        <span className="mr-2 text-hebrew">{item.nameHebrew}</span>
                        <span>•</span>
                        {/* Show Purchase Quantity (Whole Unit) instead of exact usage */}
                        <span className="mx-2 font-semibold">
                            Buy: {item.purchaseQuantity} {item.unit}
                        </span>
                        {/* Optional: Show exact usage for reference */}
                         <span className="text-gray-300 ml-1">
                            (Need: {item.totalQuantity.toFixed(2)})
                        </span>
                      </div>
                      {item.isOnSale && !item.inPantry && (
                        <div className="flex items-center text-green-600 text-[10px] font-bold mt-1">
                            <Tag size={10} className="mr-1" />
                            SALE
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
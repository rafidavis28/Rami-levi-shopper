import React, { useState } from 'react';
import { Product } from '../types';
import { formatCurrency } from '../services/engine';
import { Tag, Search, Edit2, RotateCcw } from 'lucide-react';

interface SpecialOffersProps {
  products: Product[];
  onUpdateProduct: (id: string, newPrice: number | undefined) => void;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({ products, onUpdateProduct }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<string>('');

  const filtered = products.filter(p => 
    p.nameEnglish.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.nameHebrew.includes(searchTerm)
  );

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setEditPrice(product.isOnSale && product.salePrice ? product.salePrice.toString() : product.price.toString());
  };

  const saveEdit = (id: string) => {
    const price = parseFloat(editPrice);
    if (!isNaN(price) && price > 0) {
      onUpdateProduct(id, price);
    }
    setEditingId(null);
  };

  const clearOffer = (id: string) => {
      onUpdateProduct(id, undefined); // Undefined clears the sale price
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white shadow-lg">
         <h2 className="text-2xl font-bold mb-2 flex items-center"><Tag className="mr-2"/> Store Specials</h2>
         <p className="text-purple-100">Found a deal in-store? Update the price here and we'll optimize your menu instantly.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sticky top-0 z-10">
        <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
                type="text" 
                placeholder="Search products (e.g., 'Chicken', 'עוף')..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                    <th className="p-4 text-sm font-semibold text-gray-600">Product</th>
                    <th className="p-4 text-sm font-semibold text-gray-600 text-right">Standard Price</th>
                    <th className="p-4 text-sm font-semibold text-gray-600 text-right">Your Deal</th>
                    <th className="p-4 text-sm font-semibold text-gray-600"></th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
                {filtered.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                            <div className="font-medium text-gray-800">{product.nameEnglish}</div>
                            <div className="text-xs text-gray-500">{product.nameHebrew}</div>
                        </td>
                        <td className="p-4 text-right text-gray-500 line-through decoration-gray-400 decoration-1">
                            {formatCurrency(product.price)}/{product.unit}
                        </td>
                        <td className="p-4 text-right">
                             {editingId === product.id ? (
                                 <input 
                                    type="number" 
                                    value={editPrice} 
                                    onChange={(e) => setEditPrice(e.target.value)}
                                    className="w-20 p-1 border border-purple-300 rounded text-right focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    autoFocus
                                    onBlur={() => saveEdit(product.id)}
                                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(product.id)}
                                 />
                             ) : (
                                <span className={`font-bold ${product.isOnSale ? 'text-green-600' : 'text-gray-800'}`}>
                                    {product.isOnSale ? formatCurrency(product.salePrice!) : formatCurrency(product.price)}
                                </span>
                             )}
                        </td>
                        <td className="p-4 text-right">
                            <div className="flex justify-end space-x-2">
                                {product.isOnSale && (
                                    <button onClick={() => clearOffer(product.id)} className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50" title="Reset to standard price">
                                        <RotateCcw size={16} />
                                    </button>
                                )}
                                <button onClick={() => startEdit(product)} className="p-2 text-blue-500 hover:text-blue-700 rounded-full hover:bg-blue-50" title="Edit Price">
                                    <Edit2 size={16} />
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        {filtered.length === 0 && (
            <div className="p-8 text-center text-gray-400">
                No products found.
            </div>
        )}
      </div>
    </div>
  );
};
export type Category = 'meat' | 'dairy' | 'pareve';
export type Unit = 'kg' | 'g' | 'liter' | 'ml' | 'pack' | 'unit';

export interface Product {
  id: string;
  nameHebrew: string;
  nameEnglish: string;
  price: number;
  unit: Unit;
  category: string; // e.g., "Vegetables", "Meat"
  isOnSale?: boolean;
  salePrice?: number;
}

export interface Ingredient {
  productId: string;
  quantity: number;
  unit: Unit;
}

export interface Recipe {
  id: string;
  name: string;
  category: Category;
  prepTime: number;
  servings: number;
  image: string;
  ingredients: Ingredient[];
  instructions: string[];
  tags: string[]; // e.g., 'vegetarian', 'gluten-free'
}

export interface MealSlot {
  day: string; // "Meal 1", "Meal 2" or "Sunday Lunch"
  type: 'lunch' | 'dinner';
  recipeId: string | null;
}

export interface ShoppingItem extends Product {
  totalQuantity: number; // Exact amount needed for cooking (e.g. 0.25)
  purchaseQuantity: number; // Amount to buy (e.g. 1)
  estimatedCost: number;
  inPantry: boolean;
}

export interface UserPreferences {
  hasCompletedOnboarding: boolean;
  kashrut: 'kosher' | 'mixed';
  peopleCount: number;
  budget: number;
  dietary: {
    vegetarian: boolean;
    glutenFree: boolean;
  };
  mealsPerWeek: {
    lunch: number;
    dinner: number;
  };
  pantry: string[]; // List of product IDs in pantry
  dislikes: string[]; // List of product IDs or categories user dislikes
}
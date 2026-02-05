import { MOCK_RECIPES } from '../data';
import { MealSlot, Product, Recipe, ShoppingItem, UserPreferences } from '../types';

export const generateWeeklyPlan = (prefs: UserPreferences, products: Product[]): MealSlot[] => {
  const plan: MealSlot[] = [];

  // Helper: Calculate how many ingredients in a recipe are on sale
  const getSaleScore = (recipe: Recipe) => {
    let score = 0;
    recipe.ingredients.forEach(ing => {
        const prod = products.find(p => p.id === ing.productId);
        if (prod && prod.isOnSale) {
            score++;
        }
    });
    return score;
  };

  // 1. Filter Recipes based on Dietary Preferences AND Dislikes
  let availableRecipes = MOCK_RECIPES.filter(recipe => {
    // Dietary checks
    if (prefs.dietary.vegetarian && recipe.category === 'meat') return false;
    if (prefs.dietary.glutenFree && !recipe.tags.includes('gluten-free')) return false; 
    
    // Dislike checks: Filter out recipes that contain disliked ingredients
    const hasDislikedItem = recipe.ingredients.some(ing => 
      prefs.dislikes.includes(ing.productId)
    );
    if (hasDislikedItem) return false;

    return true;
  });

  // Fallback if filters are too strict
  if (availableRecipes.length === 0) {
    availableRecipes = MOCK_RECIPES.filter(recipe => {
        if (prefs.dietary.vegetarian && recipe.category === 'meat') return false;
        return true;
    });
  }

  // 2. Optimization: Sort recipes to prioritize cost savings
  // Advanced Shuffle: Fisher-Yates shuffle for true randomness
  for (let i = availableRecipes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [availableRecipes[i], availableRecipes[j]] = [availableRecipes[j], availableRecipes[i]];
  }
  
  // Then, sort by Sale Score (Descending) - recipes with more deals float to top
  // We use a stable sort approach to keep some randomness among equal scores
  availableRecipes.sort((a, b) => getSaleScore(b) - getSaleScore(a));

  // 3. Generate Lunch Slots
  // Pick unique recipes if possible
  const lunchRecipes = availableRecipes.slice(0, prefs.mealsPerWeek.lunch);
  
  lunchRecipes.forEach((recipe, i) => {
      plan.push({
          day: `Lunch ${i + 1}`,
          type: 'lunch',
          recipeId: recipe.id
      });
  });

  // 4. Generate Dinner Slots
  // Avoid repeating lunch recipes for dinner if possible
  const usedIds = new Set(lunchRecipes.map(r => r.id));
  const remainingRecipes = availableRecipes.filter(r => !usedIds.has(r.id));
  
  // If we run out of unique recipes, refill from the full pool
  const dinnerPool = remainingRecipes.length >= prefs.mealsPerWeek.dinner 
    ? remainingRecipes 
    : availableRecipes; // Fallback to reusing if we must

  // Shuffle dinner pool again to avoid static order if we fell back
  if (dinnerPool === availableRecipes) {
      for (let i = dinnerPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [dinnerPool[i], dinnerPool[j]] = [dinnerPool[j], dinnerPool[i]];
      }
  }

  const dinnerRecipes = dinnerPool.slice(0, prefs.mealsPerWeek.dinner);

  dinnerRecipes.forEach((recipe, i) => {
    plan.push({
      day: `Dinner ${i + 1}`,
      type: 'dinner',
      recipeId: recipe.id
    });
  });

  return plan;
};

export const calculateShoppingList = (plan: MealSlot[], prefs: UserPreferences, products: Product[]): ShoppingItem[] => {
  const itemMap = new Map<string, ShoppingItem>();

  plan.forEach(slot => {
    if (!slot.recipeId) return;
    const recipe = MOCK_RECIPES.find(r => r.id === slot.recipeId);
    if (!recipe) return;

    // Scale factor based on people vs recipe servings
    const scale = prefs.peopleCount / recipe.servings;

    recipe.ingredients.forEach(ing => {
      const product = products.find(p => p.id === ing.productId);
      if (!product) return;

      const current = itemMap.get(product.id);
      const quantityToAdd = ing.quantity * scale;
      
      const inPantry = prefs.pantry.includes(product.id);

      if (current) {
        current.totalQuantity += quantityToAdd;
        // Recalculate purchase quantity and cost later
      } else {
        itemMap.set(product.id, {
          ...product,
          totalQuantity: quantityToAdd,
          purchaseQuantity: 0, // Calculated below
          estimatedCost: 0, // Calculated below
          inPantry: inPantry
        });
      }
    });
  });

  // Final Pass: Round up discrete units and calculate cost
  const items = Array.from(itemMap.values());
  
  return items.map(item => {
    const priceToUse = item.isOnSale && item.salePrice ? item.salePrice : item.price;
    
    let purchaseQty = item.totalQuantity;

    // Logic: If it's a discrete object (Pack, Unit, Bottle/Liter), you must buy the whole thing.
    // If it's weight (kg, g), you typically pay for exactly what you weigh (or close enough).
    if (['pack', 'unit', 'liter'].includes(item.unit)) {
        purchaseQty = Math.ceil(item.totalQuantity);
    } else {
        // For weight, round to 2 decimals
        purchaseQty = Math.round(item.totalQuantity * 100) / 100;
    }

    return {
        ...item,
        purchaseQuantity: purchaseQty,
        estimatedCost: purchaseQty * priceToUse
    };
  });
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('he-IL', { style: 'currency', currency: 'ILS' }).format(amount);
};
import { Product, Recipe } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // --- PROTEINS (MEAT) ---
  { id: 'p1', nameHebrew: 'חזה עוף טרי', nameEnglish: 'Fresh Chicken Breast', price: 39.90, unit: 'kg', category: 'Meat' },
  { id: 'p2', nameHebrew: 'בשר טחון טרי', nameEnglish: 'Fresh Ground Beef', price: 49.90, unit: 'kg', category: 'Meat' },
  { id: 'p3', nameHebrew: 'כרעיים עוף', nameEnglish: 'Chicken Thighs', price: 24.90, unit: 'kg', category: 'Meat' },
  // Removed Salmon (p4) and Tilapia (p5)
  { id: 'p35', nameHebrew: 'נקניקיות', nameEnglish: 'Hot Dogs', price: 19.90, unit: 'pack', category: 'Meat' },
  { id: 'p36', nameHebrew: 'שניצל מוכן', nameEnglish: 'Frozen Schnitzel', price: 34.90, unit: 'pack', category: 'Meat' },
  { id: 'p42', nameHebrew: 'טונה בשמן', nameEnglish: 'Canned Tuna', price: 5.90, unit: 'unit', category: 'Pantry' }, // Changed category to Pantry for consistency, though 'Fish' is valid
  { id: 'p43', nameHebrew: 'כנפיים', nameEnglish: 'Chicken Wings', price: 12.90, unit: 'kg', category: 'Meat' },
  { id: 'p44', nameHebrew: 'המבורגר קפוא', nameEnglish: 'Frozen Burgers', price: 29.90, unit: 'pack', category: 'Meat' },
  { id: 'p54', nameHebrew: 'פרגיות', nameEnglish: 'Pargiyot (Boneless Thighs)', price: 59.90, unit: 'kg', category: 'Meat' },
  { id: 'p55', nameHebrew: 'בשר גולש', nameEnglish: 'Beef Cubes (Goulash)', price: 45.90, unit: 'kg', category: 'Meat' },
  { id: 'p56', nameHebrew: 'קבב קפוא', nameEnglish: 'Frozen Kebabs', price: 29.90, unit: 'pack', category: 'Meat' },

  // --- VEGETARIAN PROTEINS ---
  { id: 'p6', nameHebrew: 'טופו', nameEnglish: 'Tofu', price: 14.90, unit: 'pack', category: 'Vegetarian' },
  { id: 'p7', nameHebrew: 'ביצים L', nameEnglish: 'Eggs (L)', price: 12.90, unit: 'pack', category: 'Dairy' },
  { id: 'p12', nameHebrew: 'עדשים ירוקות', nameEnglish: 'Green Lentils', price: 9.90, unit: 'pack', category: 'Pantry' },
  { id: 'p13', nameHebrew: 'חומוס גרגרים', nameEnglish: 'Chickpeas (Can)', price: 5.90, unit: 'unit', category: 'Pantry' },
  { id: 'p47', nameHebrew: 'שעועית לבנה', nameEnglish: 'White Beans (Can)', price: 5.90, unit: 'unit', category: 'Pantry' },
  { id: 'p57', nameHebrew: 'עדשים כתומות', nameEnglish: 'Red Lentils', price: 9.90, unit: 'pack', category: 'Pantry' },
  { id: 'p58', nameHebrew: 'גרגירי חומוס קפוא', nameEnglish: 'Frozen Chickpeas', price: 19.90, unit: 'pack', category: 'Pantry' },
  { id: 'p59', nameHebrew: 'אדממה', nameEnglish: 'Edamame', price: 14.90, unit: 'pack', category: 'Vegetarian' },

  // --- DAIRY ---
  { id: 'p29', nameHebrew: 'גבינה לבנה', nameEnglish: 'White Cheese', price: 5.50, unit: 'unit', category: 'Dairy' },
  { id: 'p30', nameHebrew: 'קוטג', nameEnglish: 'Cottage Cheese', price: 5.90, unit: 'unit', category: 'Dairy' },
  { id: 'p31', nameHebrew: 'גבינה צהובה', nameEnglish: 'Yellow Cheese', price: 18.90, unit: 'pack', category: 'Dairy' },
  { id: 'p32', nameHebrew: 'שמנת לבישול', nameEnglish: 'Cooking Cream', price: 11.90, unit: 'unit', category: 'Dairy' },
  { id: 'p33', nameHebrew: 'יוגורט', nameEnglish: 'Yogurt', price: 3.90, unit: 'unit', category: 'Dairy' },
  { id: 'p34', nameHebrew: 'חלב', nameEnglish: 'Milk', price: 6.20, unit: 'unit', category: 'Dairy' },
  { id: 'p52', nameHebrew: 'בולגרית', nameEnglish: 'Feta Cheese', price: 16.90, unit: 'pack', category: 'Dairy' },
  { id: 'p53', nameHebrew: 'חמאה', nameEnglish: 'Butter', price: 8.90, unit: 'pack', category: 'Dairy' },
  { id: 'p60', nameHebrew: 'שמנת מתוקה', nameEnglish: 'Heavy Cream', price: 8.90, unit: 'unit', category: 'Dairy' },
  { id: 'p61', nameHebrew: 'מוצרלה מגורדת', nameEnglish: 'Shredded Mozzarella', price: 21.90, unit: 'pack', category: 'Dairy' },

  // --- PANTRY / GRAINS ---
  { id: 'p8', nameHebrew: 'אורז פרסי', nameEnglish: 'Persian Rice', price: 8.90, unit: 'kg', category: 'Pantry' },
  { id: 'p9', nameHebrew: 'פסטה', nameEnglish: 'Pasta', price: 4.50, unit: 'pack', category: 'Pantry' },
  { id: 'p10', nameHebrew: 'פתיתים', nameEnglish: 'Ptitim (Couscous)', price: 5.90, unit: 'pack', category: 'Pantry' },
  { id: 'p11', nameHebrew: 'קוסקוס', nameEnglish: 'Couscous', price: 7.90, unit: 'pack', category: 'Pantry' },
  { id: 'p14', nameHebrew: 'שמן זית', nameEnglish: 'Olive Oil', price: 34.90, unit: 'liter', category: 'Pantry' },
  { id: 'p15', nameHebrew: 'רסק עגבניות', nameEnglish: 'Tomato Paste', price: 2.50, unit: 'unit', category: 'Pantry' },
  { id: 'p16', nameHebrew: 'לחם מלא', nameEnglish: 'Whole Wheat Bread', price: 7.90, unit: 'unit', category: 'Bakery' },
  { id: 'p37', nameHebrew: 'נודלס', nameEnglish: 'Noodles', price: 6.90, unit: 'pack', category: 'Pantry' },
  { id: 'p38', nameHebrew: 'רוטב סויה', nameEnglish: 'Soy Sauce', price: 14.90, unit: 'unit', category: 'Pantry' },
  { id: 'p39', nameHebrew: 'טחינה גולמית', nameEnglish: 'Raw Tahini', price: 16.90, unit: 'unit', category: 'Pantry' },
  { id: 'p45', nameHebrew: 'פיתות', nameEnglish: 'Pita Bread', price: 11.90, unit: 'pack', category: 'Bakery' },
  { id: 'p46', nameHebrew: 'טורטייה', nameEnglish: 'Tortillas', price: 14.90, unit: 'pack', category: 'Bakery' },
  { id: 'p48', nameHebrew: 'קמח לבן', nameEnglish: 'White Flour', price: 3.90, unit: 'kg', category: 'Pantry' },
  { id: 'p49', nameHebrew: 'פירורי לחם', nameEnglish: 'Breadcrumbs', price: 5.90, unit: 'pack', category: 'Pantry' },
  { id: 'p62', nameHebrew: 'קרם קוקוס', nameEnglish: 'Coconut Milk', price: 7.90, unit: 'unit', category: 'Pantry' },
  { id: 'p63', nameHebrew: 'רוטב עגבניות', nameEnglish: 'Tomato Sauce (Jar)', price: 11.90, unit: 'unit', category: 'Pantry' },
  { id: 'p64', nameHebrew: 'קינואה', nameEnglish: 'Quinoa', price: 19.90, unit: 'pack', category: 'Pantry' },
  { id: 'p65', nameHebrew: 'בורגול', nameEnglish: 'Bulgur', price: 8.90, unit: 'pack', category: 'Pantry' },
  { id: 'p66', nameHebrew: 'מיונז', nameEnglish: 'Mayonnaise', price: 12.90, unit: 'unit', category: 'Pantry' },
  { id: 'p67', nameHebrew: 'דבש', nameEnglish: 'Honey', price: 19.90, unit: 'unit', category: 'Pantry' },
  { id: 'p68', nameHebrew: 'סילאן', nameEnglish: 'Date Syrup (Silan)', price: 16.90, unit: 'unit', category: 'Pantry' },
  { id: 'p76', nameHebrew: 'ניוקי', nameEnglish: 'Gnocchi', price: 12.90, unit: 'pack', category: 'Pantry' },
  { id: 'p77', nameHebrew: 'בצק עלים', nameEnglish: 'Puff Pastry (Frozen)', price: 16.90, unit: 'pack', category: 'Bakery' },

  // --- PRODUCE ---
  { id: 'p17', nameHebrew: 'עגבניות', nameEnglish: 'Tomatoes', price: 4.90, unit: 'kg', category: 'Produce' },
  { id: 'p18', nameHebrew: 'מלפפונים', nameEnglish: 'Cucumbers', price: 5.90, unit: 'kg', category: 'Produce' },
  { id: 'p19', nameHebrew: 'בצל יבש', nameEnglish: 'Onions', price: 3.90, unit: 'kg', category: 'Produce' },
  { id: 'p20', nameHebrew: 'תפוחי אדמה', nameEnglish: 'Potatoes', price: 4.90, unit: 'kg', category: 'Produce' },
  { id: 'p21', nameHebrew: 'גזר', nameEnglish: 'Carrots', price: 3.90, unit: 'kg', category: 'Produce' },
  { id: 'p22', nameHebrew: 'פלפל אדום', nameEnglish: 'Red Pepper', price: 9.90, unit: 'kg', category: 'Produce' },
  { id: 'p23', nameHebrew: 'קישואים', nameEnglish: 'Zucchini', price: 6.90, unit: 'kg', category: 'Produce' },
  { id: 'p24', nameHebrew: 'חצילים', nameEnglish: 'Eggplant', price: 5.90, unit: 'kg', category: 'Produce' },
  { id: 'p25', nameHebrew: 'ברוקולי', nameEnglish: 'Broccoli', price: 12.90, unit: 'pack', category: 'Produce' },
  { id: 'p26', nameHebrew: 'כרובית', nameEnglish: 'Cauliflower', price: 8.90, unit: 'unit', category: 'Produce' },
  { id: 'p27', nameHebrew: 'פטריות', nameEnglish: 'Mushrooms', price: 9.90, unit: 'pack', category: 'Produce' },
  { id: 'p28', nameHebrew: 'בטטה', nameEnglish: 'Sweet Potato', price: 7.90, unit: 'kg', category: 'Produce' },
  { id: 'p40', nameHebrew: 'שום', nameEnglish: 'Garlic', price: 9.90, unit: 'pack', category: 'Produce' },
  { id: 'p41', nameHebrew: 'לימון', nameEnglish: 'Lemon', price: 6.90, unit: 'kg', category: 'Produce' },
  { id: 'p50', nameHebrew: 'חסה', nameEnglish: 'Lettuce', price: 5.90, unit: 'unit', category: 'Produce' },
  { id: 'p51', nameHebrew: 'פטרוזיליה', nameEnglish: 'Parsley', price: 2.90, unit: 'unit', category: 'Produce' },
  { id: 'p69', nameHebrew: 'כוסברה', nameEnglish: 'Cilantro', price: 2.90, unit: 'unit', category: 'Produce' },
  { id: 'p70', nameHebrew: 'תרד', nameEnglish: 'Spinach', price: 8.90, unit: 'pack', category: 'Produce' },
  { id: 'p71', nameHebrew: 'אבוקדו', nameEnglish: 'Avocado', price: 14.90, unit: 'kg', category: 'Produce' },
  { id: 'p72', nameHebrew: 'שעועית ירוקה קפואה', nameEnglish: 'Frozen Green Beans', price: 14.90, unit: 'pack', category: 'Produce' },
  { id: 'p73', nameHebrew: 'אפונה קפואה', nameEnglish: 'Frozen Peas', price: 14.90, unit: 'pack', category: 'Produce' },
  { id: 'p74', nameHebrew: 'תירס קפוא', nameEnglish: 'Frozen Corn', price: 14.90, unit: 'pack', category: 'Produce' },
  { id: 'p75', nameHebrew: 'כרוב לבן', nameEnglish: 'White Cabbage', price: 4.90, unit: 'kg', category: 'Produce' },
];

export const MOCK_RECIPES: Recipe[] = [
  // --- CHICKEN (Original 15 + NEW 8 = 23) ---
  { id: 'r1', name: 'Classic Schnitzel & Rice', category: 'meat', prepTime: 40, servings: 4,
    image: 'https://images.unsplash.com/photo-1599921841143-819065a5a9ac?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.8, unit: 'kg' }, { productId: 'p8', quantity: 0.5, unit: 'kg' }, { productId: 'p49', quantity: 1, unit: 'pack' }, { productId: 'p14', quantity: 0.1, unit: 'liter' }],
    instructions: ['Coat chicken in crumbs', 'Fry until golden', 'Cook rice'], tags: ['classic', 'kids'] },
  
  { id: 'r2', name: 'Roasted Chicken Thighs & Potatoes', category: 'meat', prepTime: 60, servings: 4,
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p3', quantity: 1, unit: 'kg' }, { productId: 'p20', quantity: 1, unit: 'kg' }, { productId: 'p14', quantity: 0.05, unit: 'liter' }],
    instructions: ['Season chicken', 'Cut potatoes', 'Roast at 200C for 45m'], tags: ['oven', 'easy'] },
  
  { id: 'r3', name: 'Chicken Stir Fry', category: 'meat', prepTime: 25, servings: 4,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb74b?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.5, unit: 'kg' }, { productId: 'p37', quantity: 1, unit: 'pack' }, { productId: 'p22', quantity: 0.3, unit: 'kg' }, { productId: 'p38', quantity: 1, unit: 'unit' }],
    instructions: ['Stir fry chicken', 'Add veg', 'Toss with noodles and soy'], tags: ['asian', 'quick'] },
  
  { id: 'r4', name: 'Chicken Ptitim', category: 'meat', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1627907228175-2bf841a303b4?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.5, unit: 'kg' }, { productId: 'p10', quantity: 1, unit: 'pack' }, { productId: 'p19', quantity: 0.2, unit: 'kg' }, { productId: 'p15', quantity: 1, unit: 'unit' }],
    instructions: ['Cook chicken cubes', 'Toast ptitim', 'Simmer with sauce'], tags: ['kids', 'one-pot'] },
  
  { id: 'r21', name: 'Honey Soy Chicken Wings', category: 'meat', prepTime: 45, servings: 4,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p43', quantity: 1.5, unit: 'kg' }, { productId: 'p38', quantity: 0.5, unit: 'unit' }, { productId: 'p67', quantity: 0.2, unit: 'unit' }, { productId: 'p8', quantity: 0.5, unit: 'kg' }],
    instructions: ['Marinate wings', 'Bake at 200C', 'Serve with rice'], tags: ['kids', 'finger-food'] },
  
  { id: 'r29', name: 'Chicken Curry', category: 'meat', prepTime: 40, servings: 4,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.6, unit: 'kg' }, { productId: 'p62', quantity: 1, unit: 'unit' }, { productId: 'p8', quantity: 0.5, unit: 'kg' }],
    instructions: ['Cube chicken', 'Cook with spices', 'Add coconut milk', 'Serve on rice'], tags: ['spicy', 'comfort'] },
  
  { id: 'r34', name: 'Home Shawarma', category: 'meat', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1529006557810-274bc021f99c?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p54', quantity: 0.8, unit: 'kg' }, { productId: 'p45', quantity: 1, unit: 'pack' }, { productId: 'p39', quantity: 0.5, unit: 'unit' }, { productId: 'p18', quantity: 0.5, unit: 'kg' }],
    instructions: ['Spice and fry pargiyot', 'Cut salad', 'Serve in pita with tahini'], tags: ['israeli', 'fun'] },

  { id: 'r44', name: 'Grilled Chicken Salad', category: 'meat', prepTime: 20, servings: 2,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.4, unit: 'kg' }, { productId: 'p50', quantity: 1, unit: 'unit' }, { productId: 'p17', quantity: 0.3, unit: 'kg' }, { productId: 'p18', quantity: 0.3, unit: 'kg' }],
    instructions: ['Grill chicken', 'Chop veg', 'Toss with dressing'], tags: ['light', 'healthy'] },

  { id: 'r51', name: 'Oven Baked Pargiyot', category: 'meat', prepTime: 50, servings: 4,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p54', quantity: 1, unit: 'kg' }, { productId: 'p68', quantity: 0.3, unit: 'unit' }, { productId: 'p28', quantity: 0.5, unit: 'kg' }],
    instructions: ['Marinate pargiyot in silan', 'Roast with sweet potatoes', 'Serve'], tags: ['israeli', 'dinner'] },

  { id: 'r52', name: 'Chicken & Green Bean Stir Fry', category: 'meat', prepTime: 25, servings: 4,
    image: 'https://images.unsplash.com/photo-1594221708779-94832f4320d1?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.5, unit: 'kg' }, { productId: 'p72', quantity: 1, unit: 'pack' }, { productId: 'p38', quantity: 0.5, unit: 'unit' }, { productId: 'p8', quantity: 0.5, unit: 'kg' }],
    instructions: ['Cook rice', 'Stir fry chicken', 'Add green beans and sauce'], tags: ['healthy', 'quick'] },

  { id: 'r53', name: 'Chicken Breast in Tomato Sauce', category: 'meat', prepTime: 35, servings: 4,
    image: 'https://images.unsplash.com/photo-1588723348639-650a259c6312?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.8, unit: 'kg' }, { productId: 'p63', quantity: 1, unit: 'unit' }, { productId: 'p73', quantity: 0.5, unit: 'pack' }, { productId: 'p11', quantity: 1, unit: 'pack' }],
    instructions: ['Cook couscous', 'Simmer chicken in sauce with peas', 'Serve'], tags: ['kids', 'easy'] },

  { id: 'r61', name: 'Chicken Schnitzel Sandwich', category: 'meat', prepTime: 20, servings: 2,
    image: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p36', quantity: 0.5, unit: 'pack' }, { productId: 'p16', quantity: 0.5, unit: 'unit' }, { productId: 'p66', quantity: 0.1, unit: 'unit' }, { productId: 'p18', quantity: 0.3, unit: 'kg' }],
    instructions: ['Bake/Fry schnitzel', 'Spread mayo on bread', 'Assemble sandwich'], tags: ['quick', 'lunch'] },

  { id: 'r62', name: 'Quick Pesto Chicken', category: 'meat', prepTime: 25, servings: 4,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.8, unit: 'kg' }, { productId: 'p51', quantity: 1, unit: 'unit' }, { productId: 'p40', quantity: 0.5, unit: 'pack' }, { productId: 'p9', quantity: 1, unit: 'pack' }],
    instructions: ['Blend parsley/garlic/oil for pesto', 'Sauté chicken', 'Toss with pasta'], tags: ['italian', 'fresh'] },

  { id: 'r63', name: 'Chicken Salad with Sweet Potato', category: 'meat', prepTime: 30, servings: 2,
    image: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p1', quantity: 0.4, unit: 'kg' }, { productId: 'p28', quantity: 0.4, unit: 'kg' }, { productId: 'p50', quantity: 1, unit: 'unit' }, { productId: 'p67', quantity: 0.1, unit: 'unit' }],
    instructions: ['Roast sweet potato cubes', 'Grill chicken', 'Serve over lettuce with honey dressing'], tags: ['healthy', 'salad'] },

  { id: 'r64', name: 'Chicken & Rice One Pot (Oshplo)', category: 'meat', prepTime: 60, servings: 4,
    image: 'https://images.unsplash.com/photo-1630402636636-6a75a7c2e0e1?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p3', quantity: 1, unit: 'kg' }, { productId: 'p8', quantity: 0.5, unit: 'kg' }, { productId: 'p21', quantity: 0.5, unit: 'kg' }, { productId: 'p19', quantity: 0.3, unit: 'kg' }],
    instructions: ['Fry onion and lots of carrots', 'Add chicken then rice', 'Steam together'], tags: ['traditional', 'comfort'] },

  // --- BEEF DISHES (Original 12 + NEW 6 = 18) ---
  { id: 'r5', name: 'Spaghetti Bolognese', category: 'meat', prepTime: 40, servings: 4,
    image: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p9', quantity: 1, unit: 'pack' }, { productId: 'p15', quantity: 2, unit: 'unit' }, { productId: 'p19', quantity: 0.2, unit: 'kg' }],
    instructions: ['Brown beef', 'Add sauce', 'Simmer', 'Serve over pasta'], tags: ['classic', 'comfort'] },
  
  { id: 'r6', name: 'Meatballs in Sauce', category: 'meat', prepTime: 50, servings: 4,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.6, unit: 'kg' }, { productId: 'p8', quantity: 0.5, unit: 'kg' }, { productId: 'p15', quantity: 2, unit: 'unit' }],
    instructions: ['Form balls', 'Make sauce', 'Cook balls in sauce', 'Serve with rice'], tags: ['kids', 'freezable'] },
  
  { id: 'r7', name: 'Stuffed Peppers', category: 'meat', prepTime: 70, servings: 4,
    image: 'https://images.unsplash.com/photo-1599354607476-880928220021?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p22', quantity: 1, unit: 'kg' }, { productId: 'p8', quantity: 0.3, unit: 'kg' }, { productId: 'p15', quantity: 1, unit: 'unit' }],
    instructions: ['Mix beef and rice', 'Stuff peppers', 'Cook in tomato sauce'], tags: ['traditional', 'healthy'] },
  
  { id: 'r20', name: 'Beef Burgers', category: 'meat', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p44', quantity: 1, unit: 'pack' }, { productId: 'p45', quantity: 1, unit: 'pack' }, { productId: 'p17', quantity: 0.3, unit: 'kg' }, { productId: 'p18', quantity: 0.3, unit: 'kg' }],
    instructions: ['Grill burgers', 'Serve in pita with fresh veg'], tags: ['kids', 'bbq'] },
  
  { id: 'r28', name: 'Chili con Carne', category: 'meat', prepTime: 60, servings: 4,
    image: 'https://images.unsplash.com/photo-1543340573-0518dc90538f?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p47', quantity: 2, unit: 'unit' }, { productId: 'p15', quantity: 2, unit: 'unit' }, { productId: 'p8', quantity: 0.5, unit: 'kg' }],
    instructions: ['Brown beef', 'Add beans and sauce', 'Simmer', 'Serve with rice'], tags: ['spicy', 'winter'] },

  { id: 'r33', name: 'Beef Tacos', category: 'meat', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p46', quantity: 1, unit: 'pack' }, { productId: 'p17', quantity: 0.3, unit: 'kg' }, { productId: 'p50', quantity: 1, unit: 'unit' }],
    instructions: ['Spiced beef', 'Fill tortillas', 'Top with veg'], tags: ['fun', 'dinner'] },

  { id: 'r38', name: 'Shepherd\'s Pie', category: 'meat', prepTime: 60, servings: 6,
    image: 'https://images.unsplash.com/photo-1614104230876-231367098e98?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.6, unit: 'kg' }, { productId: 'p20', quantity: 1, unit: 'kg' }, { productId: 'p15', quantity: 1, unit: 'unit' }, { productId: 'p21', quantity: 0.3, unit: 'kg' }],
    instructions: ['Cook beef mix', 'Mash potatoes', 'Layer and bake'], tags: ['comfort', 'winter'] },

  { id: 'r45', name: 'Beef Kebabs', category: 'meat', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p56', quantity: 1, unit: 'pack' }, { productId: 'p51', quantity: 1, unit: 'unit' }, { productId: 'p39', quantity: 0.5, unit: 'unit' }, { productId: 'p45', quantity: 1, unit: 'pack' }],
    instructions: ['Grill kebabs', 'Serve with tahini and pita'], tags: ['bbq', 'dinner'] },

  { id: 'r54', name: 'Hungarian Goulash', category: 'meat', prepTime: 120, servings: 6,
    image: 'https://images.unsplash.com/photo-1547496502-ffa22d388b74?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p55', quantity: 1, unit: 'kg' }, { productId: 'p20', quantity: 1, unit: 'kg' }, { productId: 'p21', quantity: 0.5, unit: 'kg' }, { productId: 'p15', quantity: 1, unit: 'unit' }],
    instructions: ['Sear beef', 'Add veggies and water', 'Simmer for 2 hours'], tags: ['winter', 'comfort'] },

  { id: 'r55', name: 'Arayes', category: 'meat', prepTime: 35, servings: 4,
    image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p45', quantity: 1, unit: 'pack' }, { productId: 'p14', quantity: 0.05, unit: 'liter' }, { productId: 'p39', quantity: 0.5, unit: 'unit' }],
    instructions: ['Stuff pita with spiced raw beef', 'Grill or bake until crispy'], tags: ['israeli', 'dinner'] },

  { id: 'r65', name: 'Siniya (Beef & Eggplant Pie)', category: 'meat', prepTime: 50, servings: 4,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p24', quantity: 1, unit: 'kg' }, { productId: 'p39', quantity: 0.5, unit: 'unit' }, { productId: 'p17', quantity: 0.5, unit: 'kg' }],
    instructions: ['Roast eggplant', 'Fry beef', 'Layer with tahini and bake'], tags: ['middle-eastern', 'dinner'] },

  { id: 'r66', name: 'Beef & Broccoli Stir Fry', category: 'meat', prepTime: 25, servings: 4,
    image: 'https://images.unsplash.com/photo-1543826173-70651703c5a4?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p55', quantity: 0.6, unit: 'kg' }, { productId: 'p25', quantity: 1, unit: 'pack' }, { productId: 'p38', quantity: 0.5, unit: 'unit' }, { productId: 'p8', quantity: 0.5, unit: 'kg' }],
    instructions: ['Slice beef thin', 'Stir fry with broccoli and soy', 'Serve with rice'], tags: ['asian', 'quick'] },

  { id: 'r67', name: 'Stuffed Zucchini Boats', category: 'meat', prepTime: 50, servings: 4,
    image: 'https://images.unsplash.com/photo-1590553755255-b46187515159?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p23', quantity: 1.5, unit: 'kg' }, { productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p63', quantity: 1, unit: 'unit' }, { productId: 'p8', quantity: 0.2, unit: 'kg' }],
    instructions: ['Hollow zucchini', 'Fill with beef/rice mix', 'Cook in sauce'], tags: ['healthy', 'dinner'] },

  { id: 'r68', name: 'Puff Pastry Meat Roll', category: 'meat', prepTime: 45, servings: 6,
    image: 'https://images.unsplash.com/photo-1616231902824-3f822e11df31?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p77', quantity: 1, unit: 'pack' }, { productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p19', quantity: 0.3, unit: 'kg' }, { productId: 'p7', quantity: 1, unit: 'pack' }],
    instructions: ['Fry beef and onions', 'Fill pastry and roll', 'Bake until golden'], tags: ['kids', 'shabbat'] },

  { id: 'r69', name: 'Sausage & Potato Bake', category: 'meat', prepTime: 40, servings: 4,
    image: 'https://images.unsplash.com/photo-1585325701165-351af916e581?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p35', quantity: 1, unit: 'pack' }, { productId: 'p20', quantity: 1, unit: 'kg' }, { productId: 'p19', quantity: 0.3, unit: 'kg' }, { productId: 'p14', quantity: 0.05, unit: 'liter' }],
    instructions: ['Cut sausages and potatoes', 'Toss in oil/spices', 'Bake'], tags: ['kids', 'cheap'] },

  { id: 'r70', name: 'Meat & Hummus', category: 'meat', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1619860434493-277579737f44?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p2', quantity: 0.5, unit: 'kg' }, { productId: 'p13', quantity: 2, unit: 'unit' }, { productId: 'p39', quantity: 0.5, unit: 'unit' }, { productId: 'p45', quantity: 1, unit: 'pack' }],
    instructions: ['Make fresh hummus (blend chickpeas/tahini)', 'Fry spiced beef', 'Serve on top'], tags: ['israeli', 'dinner'] },


  // --- TUNA DISHES (Only Canned Tuna) ---
  { id: 'r22', name: 'Tuna Salad Sandwich', category: 'pareve', prepTime: 10, servings: 2,
    image: 'https://images.unsplash.com/photo-1550505393-c5f903f71c9d?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p42', quantity: 2, unit: 'unit' }, { productId: 'p16', quantity: 0.5, unit: 'unit' }, { productId: 'p18', quantity: 0.3, unit: 'kg' }, { productId: 'p66', quantity: 0.1, unit: 'unit' }],
    instructions: ['Mix tuna and mayo', 'Serve in bread with cucumber'], tags: ['quick', 'lunch'] },

  { id: 'r40', name: 'Tuna Pasta Bake', category: 'dairy', prepTime: 45, servings: 4,
    image: 'https://images.unsplash.com/photo-1560155016-bd4879ae8f21?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p9', quantity: 1, unit: 'pack' }, { productId: 'p42', quantity: 2, unit: 'unit' }, { productId: 'p63', quantity: 1, unit: 'unit' }, { productId: 'p31', quantity: 0.5, unit: 'pack' }],
    instructions: ['Mix cooked pasta, tuna, sauce', 'Top with cheese', 'Bake'], tags: ['kids', 'easy'] },

  { id: 'r73', name: 'Tuna Patties', category: 'pareve', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p42', quantity: 3, unit: 'unit' }, { productId: 'p49', quantity: 0.5, unit: 'pack' }, { productId: 'p7', quantity: 2, unit: 'unit' }, { productId: 'p20', quantity: 0.5, unit: 'kg' }],
    instructions: ['Mix tuna, crumbs, eggs, potato', 'Fry patties', 'Serve with salad'], tags: ['kids', 'cheap'] },

  { id: 'r75', name: 'Pasta Salad with Tuna', category: 'pareve', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p9', quantity: 1, unit: 'pack' }, { productId: 'p42', quantity: 2, unit: 'unit' }, { productId: 'p74', quantity: 0.5, unit: 'pack' }, { productId: 'p66', quantity: 0.2, unit: 'unit' }],
    instructions: ['Cook and cool pasta', 'Mix with tuna, corn, mayo', 'Chill'], tags: ['cold', 'lunch'] },


  // --- VEGETARIAN / PAREVE / DAIRY (Original 25 + NEW 15 = 40) ---
  { id: 'r10', name: 'Shakshuka', category: 'pareve', prepTime: 25, servings: 4,
    image: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p7', quantity: 1, unit: 'pack' }, { productId: 'p17', quantity: 1, unit: 'kg' }, { productId: 'p22', quantity: 0.3, unit: 'kg' }, { productId: 'p16', quantity: 1, unit: 'unit' }],
    instructions: ['Cook sauce', 'Crack eggs', 'Cover until set'], tags: ['breakfast', 'dinner', 'vegetarian'] },
  
  { id: 'r11', name: 'Creamy Mushroom Pasta', category: 'dairy', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p9', quantity: 1, unit: 'pack' }, { productId: 'p27', quantity: 2, unit: 'pack' }, { productId: 'p60', quantity: 1, unit: 'unit' }],
    instructions: ['Boil pasta', 'Sauté mushrooms', 'Add cream', 'Combine'], tags: ['kids', 'quick'] },
  
  { id: 'r12', name: 'Lentil Curry', category: 'pareve', prepTime: 45, servings: 4,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p12', quantity: 1, unit: 'pack' }, { productId: 'p28', quantity: 0.8, unit: 'kg' }, { productId: 'p19', quantity: 0.2, unit: 'kg' }, { productId: 'p62', quantity: 1, unit: 'unit' }],
    instructions: ['Sauté onions', 'Add lentils and potato', 'Add coconut milk', 'Simmer'], tags: ['vegan', 'healthy'] },
  
  { id: 'r13', name: 'Vegetable Quiche', category: 'dairy', prepTime: 60, servings: 6,
    image: 'https://images.unsplash.com/photo-1612182062633-9524ca862134?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p29', quantity: 1, unit: 'unit' }, { productId: 'p30', quantity: 1, unit: 'unit' }, { productId: 'p7', quantity: 3, unit: 'unit' }, { productId: 'p23', quantity: 0.5, unit: 'kg' }],
    instructions: ['Mix cheese and eggs', 'Grate zucchini', 'Bake until firm'], tags: ['dinner', 'freezable'] },
  
  { id: 'r14', name: 'Majadra', category: 'pareve', prepTime: 50, servings: 4,
    image: 'https://images.unsplash.com/photo-1511690656952-34342d5c2895?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p8', quantity: 0.5, unit: 'kg' }, { productId: 'p12', quantity: 0.5, unit: 'pack' }, { productId: 'p19', quantity: 0.5, unit: 'kg' }],
    instructions: ['Cook lentils partially', 'Cook rice', 'Fry lots of onions', 'Mix'], tags: ['vegan', 'cheap'] },
  
  { id: 'r15', name: 'Tofu Stir Fry', category: 'pareve', prepTime: 25, servings: 3,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p6', quantity: 2, unit: 'pack' }, { productId: 'p25', quantity: 1, unit: 'pack' }, { productId: 'p21', quantity: 0.3, unit: 'kg' }, { productId: 'p38', quantity: 1, unit: 'unit' }],
    instructions: ['Cube tofu', 'Stir fry veggies', 'Add sauce'], tags: ['vegan', 'healthy'] },
  
  { id: 'r16', name: 'Roasted Cauliflower', category: 'pareve', prepTime: 40, servings: 4,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p26', quantity: 1, unit: 'unit' }, { productId: 'p39', quantity: 1, unit: 'unit' }, { productId: 'p41', quantity: 0.2, unit: 'kg' }, { productId: 'p45', quantity: 1, unit: 'pack' }],
    instructions: ['Roast cauliflower', 'Mix tehina', 'Serve with pita'], tags: ['light', 'vegan'] },
  
  { id: 'r18', name: 'Egg Salad', category: 'pareve', prepTime: 15, servings: 2,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p17', quantity: 0.5, unit: 'kg' }, { productId: 'p18', quantity: 0.5, unit: 'kg' }, { productId: 'p7', quantity: 2, unit: 'unit' }, { productId: 'p66', quantity: 0.1, unit: 'unit' }],
    instructions: ['Chop veg', 'Boil eggs', 'Mix with mayo'], tags: ['light', 'healthy'] },
  
  { id: 'r19', name: 'Sabich Sandwich', category: 'pareve', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1626804475297-411d8c283021?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p24', quantity: 1, unit: 'kg' }, { productId: 'p7', quantity: 4, unit: 'unit' }, { productId: 'p39', quantity: 1, unit: 'unit' }, { productId: 'p45', quantity: 1, unit: 'pack' }],
    instructions: ['Fry eggplant', 'Boil eggs', 'Assemble in pita'], tags: ['israeli', 'vegetarian'] },

  { id: 'r23', name: 'Omelet & Salad', category: 'pareve', prepTime: 15, servings: 2,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414395d8?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p7', quantity: 4, unit: 'unit' }, { productId: 'p17', quantity: 0.3, unit: 'kg' }, { productId: 'p18', quantity: 0.3, unit: 'kg' }, { productId: 'p16', quantity: 0.5, unit: 'unit' }],
    instructions: ['Fry omelet', 'Chop salad', 'Serve with bread'], tags: ['breakfast', 'dinner'] },

  { id: 'r24', name: 'Pesto Pasta', category: 'dairy', prepTime: 15, servings: 4,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p9', quantity: 1, unit: 'pack' }, { productId: 'p52', quantity: 0.5, unit: 'pack' }, { productId: 'p14', quantity: 0.1, unit: 'liter' }],
    instructions: ['Cook pasta', 'Mix with pesto/oil', 'Top with cheese'], tags: ['quick', 'vegetarian'] },

  { id: 'r26', name: 'Greek Salad', category: 'dairy', prepTime: 15, servings: 2,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p17', quantity: 0.4, unit: 'kg' }, { productId: 'p18', quantity: 0.4, unit: 'kg' }, { productId: 'p52', quantity: 0.5, unit: 'pack' }, { productId: 'p14', quantity: 0.05, unit: 'liter' }],
    instructions: ['Chop veg coarsely', 'Add feta', 'Olive oil dressing'], tags: ['light', 'summer'] },

  { id: 'r27', name: 'Grilled Cheese', category: 'dairy', prepTime: 10, servings: 2,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p16', quantity: 0.5, unit: 'unit' }, { productId: 'p31', quantity: 0.5, unit: 'pack' }, { productId: 'p53', quantity: 0.2, unit: 'pack' }],
    instructions: ['Butter bread', 'Add cheese', 'Fry until melted'], tags: ['kids', 'quick'] },

  { id: 'r31', name: 'Vegetable Soup', category: 'pareve', prepTime: 45, servings: 4,
    image: 'https://images.unsplash.com/photo-1547592166-23acbe3b624b?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p21', quantity: 0.3, unit: 'kg' }, { productId: 'p20', quantity: 0.3, unit: 'kg' }, { productId: 'p23', quantity: 0.3, unit: 'kg' }, { productId: 'p19', quantity: 0.2, unit: 'kg' }],
    instructions: ['Chop all veg', 'Sauté onion', 'Simmer in water'], tags: ['healthy', 'winter'] },

  { id: 'r35', name: 'Fried Rice', category: 'pareve', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p8', quantity: 0.5, unit: 'kg' }, { productId: 'p7', quantity: 3, unit: 'unit' }, { productId: 'p21', quantity: 0.2, unit: 'kg' }, { productId: 'p73', quantity: 0.5, unit: 'pack' }],
    instructions: ['Cook rice', 'Scramble eggs', 'Fry together with veg'], tags: ['asian', 'vegetarian'] },

  { id: 'r36', name: 'Potato Gratin', category: 'dairy', prepTime: 60, servings: 6,
    image: 'https://images.unsplash.com/photo-1565267425110-86c2317135e8?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p20', quantity: 1.5, unit: 'kg' }, { productId: 'p60', quantity: 2, unit: 'unit' }, { productId: 'p40', quantity: 0.5, unit: 'pack' }],
    instructions: ['Slice potatoes thin', 'Cover with cream/garlic', 'Bake'], tags: ['indulgent', 'side'] },

  { id: 'r37', name: 'Eggplant Parmesan', category: 'dairy', prepTime: 60, servings: 4,
    image: 'https://images.unsplash.com/photo-1622329244033-659392e62052?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p24', quantity: 1, unit: 'kg' }, { productId: 'p63', quantity: 1, unit: 'unit' }, { productId: 'p31', quantity: 1, unit: 'pack' }, { productId: 'p49', quantity: 0.5, unit: 'pack' }],
    instructions: ['Bread and fry eggplant', 'Layer with sauce/cheese', 'Bake'], tags: ['italian', 'vegetarian'] },

  { id: 'r39', name: 'Couscous & Veggies', category: 'pareve', prepTime: 40, servings: 4,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356f36?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p11', quantity: 1, unit: 'pack' }, { productId: 'p21', quantity: 0.3, unit: 'kg' }, { productId: 'p23', quantity: 0.3, unit: 'kg' }, { productId: 'p13', quantity: 1, unit: 'unit' }],
    instructions: ['Make couscous', 'Boil vegetable soup', 'Serve together'], tags: ['traditional', 'healthy'] },

  { id: 'r41', name: 'Tortilla Pizza', category: 'dairy', prepTime: 15, servings: 2,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p46', quantity: 0.5, unit: 'pack' }, { productId: 'p31', quantity: 0.5, unit: 'pack' }, { productId: 'p15', quantity: 0.5, unit: 'unit' }, { productId: 'p27', quantity: 0.5, unit: 'pack' }],
    instructions: ['Sauce tortilla', 'Top with cheese/toppings', 'Bake 10 mins'], tags: ['kids', 'snack'] },

  { id: 'r46', name: 'Falafel in Pita', category: 'pareve', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p45', quantity: 1, unit: 'pack' }, { productId: 'p39', quantity: 0.5, unit: 'unit' }, { productId: 'p18', quantity: 0.5, unit: 'kg' }, { productId: 'p58', quantity: 1, unit: 'pack' }],
    instructions: ['Fry falafel (from mix)', 'Chop salad', 'Serve with tahini'], tags: ['israeli', 'vegan'] },

  { id: 'r48', name: 'Zucchini Fritters', category: 'pareve', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1596911681729-281c8567222d?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p23', quantity: 1, unit: 'kg' }, { productId: 'p7', quantity: 3, unit: 'unit' }, { productId: 'p48', quantity: 0.2, unit: 'kg' }, { productId: 'p33', quantity: 1, unit: 'unit' }],
    instructions: ['Grate zucchini', 'Mix with eggs/flour', 'Fry', 'Serve with yogurt'], tags: ['summer', 'light'] },

  { id: 'r49', name: 'Macaroni & Cheese', category: 'dairy', prepTime: 25, servings: 4,
    image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p9', quantity: 1, unit: 'pack' }, { productId: 'p31', quantity: 1, unit: 'pack' }, { productId: 'p34', quantity: 0.5, unit: 'unit' }, { productId: 'p53', quantity: 0.2, unit: 'pack' }],
    instructions: ['Boil pasta', 'Make cheese sauce', 'Mix'], tags: ['kids', 'comfort'] },

  { id: 'r57', name: 'Quinoa Salad', category: 'pareve', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p64', quantity: 1, unit: 'pack' }, { productId: 'p28', quantity: 0.5, unit: 'kg' }, { productId: 'p57', quantity: 0.5, unit: 'pack' }, { productId: 'p14', quantity: 0.1, unit: 'liter' }],
    instructions: ['Cook quinoa and lentils', 'Roast sweet potato', 'Mix with dressing'], tags: ['vegan', 'healthy'] },

  { id: 'r58', name: 'Pasta Rose', category: 'dairy', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1626844131082-256783844137?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p9', quantity: 1, unit: 'pack' }, { productId: 'p63', quantity: 0.5, unit: 'unit' }, { productId: 'p60', quantity: 0.5, unit: 'unit' }, { productId: 'p61', quantity: 0.5, unit: 'pack' }],
    instructions: ['Boil pasta', 'Mix tomato sauce and cream', 'Combine'], tags: ['kids', 'comfort'] },

  { id: 'r59', name: 'Mushroom Quiche', category: 'dairy', prepTime: 60, servings: 6,
    image: 'https://images.unsplash.com/photo-1621256330691-12f71661d981?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p27', quantity: 2, unit: 'pack' }, { productId: 'p29', quantity: 1, unit: 'unit' }, { productId: 'p30', quantity: 1, unit: 'unit' }, { productId: 'p7', quantity: 3, unit: 'unit' }],
    instructions: ['Sauté mushrooms', 'Mix cheeses and eggs', 'Bake'], tags: ['dinner', 'vegetarian'] },
    
  { id: 'r60', name: 'Bulgur Salad (Tabbouleh)', category: 'pareve', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1542528180-a1208c5169a5?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p65', quantity: 0.5, unit: 'pack' }, { productId: 'p51', quantity: 3, unit: 'unit' }, { productId: 'p17', quantity: 0.3, unit: 'kg' }, { productId: 'p14', quantity: 0.1, unit: 'liter' }],
    instructions: ['Soak bulgur', 'Chop herbs finely', 'Mix with lemon/oil'], tags: ['vegan', 'light'] },

  { id: 'r76', name: 'Gnocchi Tomato Cream', category: 'dairy', prepTime: 15, servings: 4,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p76', quantity: 2, unit: 'pack' }, { productId: 'p63', quantity: 1, unit: 'unit' }, { productId: 'p32', quantity: 1, unit: 'unit' }, { productId: 'p61', quantity: 0.5, unit: 'pack' }],
    instructions: ['Boil gnocchi (2 mins)', 'Heat sauce and cream', 'Mix'], tags: ['quick', 'kids'] },

  { id: 'r77', name: 'Crispy Tofu Nuggets', category: 'pareve', prepTime: 30, servings: 3,
    image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p6', quantity: 2, unit: 'pack' }, { productId: 'p49', quantity: 1, unit: 'pack' }, { productId: 'p7', quantity: 2, unit: 'unit' }, { productId: 'p14', quantity: 0.1, unit: 'liter' }],
    instructions: ['Cube tofu', 'Dip in egg then crumbs', 'Fry or bake'], tags: ['kids', 'vegan-option'] },

  { id: 'r78', name: 'Cabbage Salad (Coleslaw)', category: 'pareve', prepTime: 15, servings: 4,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p75', quantity: 0.5, unit: 'kg' }, { productId: 'p21', quantity: 0.2, unit: 'kg' }, { productId: 'p66', quantity: 0.2, unit: 'unit' }, { productId: 'p41', quantity: 0.2, unit: 'kg' }],
    instructions: ['Shred cabbage and carrots', 'Mix with mayo and lemon', 'Season'], tags: ['side', 'salad'] },

  { id: 'r79', name: 'Vegetable Fried Noodles', category: 'pareve', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1543826173-1beeb97525d8?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p37', quantity: 1, unit: 'pack' }, { productId: 'p75', quantity: 0.3, unit: 'kg' }, { productId: 'p21', quantity: 0.2, unit: 'kg' }, { productId: 'p38', quantity: 0.5, unit: 'unit' }],
    instructions: ['Boil noodles', 'Stir fry veggies', 'Toss with soy sauce'], tags: ['asian', 'quick'] },

  { id: 'r80', name: 'Green Shakshuka', category: 'dairy', prepTime: 25, servings: 4,
    image: 'https://images.unsplash.com/photo-1613843575917-8e3d81b21245?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p70', quantity: 1, unit: 'pack' }, { productId: 'p32', quantity: 1, unit: 'unit' }, { productId: 'p7', quantity: 4, unit: 'unit' }, { productId: 'p52', quantity: 0.5, unit: 'pack' }],
    instructions: ['Wilt spinach in cream', 'Crack eggs', 'Sprinkle cheese', 'Cover'], tags: ['breakfast', 'brunch'] },

  { id: 'r81', name: 'Potato Salad', category: 'pareve', prepTime: 30, servings: 4,
    image: 'https://images.unsplash.com/photo-1599120025700-111162464731?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p20', quantity: 1, unit: 'kg' }, { productId: 'p7', quantity: 3, unit: 'unit' }, { productId: 'p66', quantity: 0.3, unit: 'unit' }, { productId: 'p18', quantity: 0.3, unit: 'kg' }],
    instructions: ['Boil potatoes and eggs', 'Dice and mix with mayo', 'Add pickles'], tags: ['side', 'picnic'] },

  { id: 'r82', name: 'Avocado Toast & Egg', category: 'pareve', prepTime: 10, servings: 2,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414395d8?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p16', quantity: 0.5, unit: 'unit' }, { productId: 'p71', quantity: 0.5, unit: 'kg' }, { productId: 'p7', quantity: 2, unit: 'unit' }, { productId: 'p41', quantity: 0.2, unit: 'kg' }],
    instructions: ['Toast bread', 'Mash avocado with lemon', 'Top with fried egg'], tags: ['breakfast', 'light'] },

  { id: 'r83', name: 'Quesadillas', category: 'dairy', prepTime: 15, servings: 2,
    image: 'https://images.unsplash.com/photo-1559811814-e2c57b5e69df?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p46', quantity: 0.5, unit: 'pack' }, { productId: 'p31', quantity: 0.5, unit: 'pack' }, { productId: 'p74', quantity: 0.2, unit: 'pack' }, { productId: 'p17', quantity: 0.3, unit: 'kg' }],
    instructions: ['Fill tortilla with cheese/corn', 'Fold and fry', 'Serve with tomato'], tags: ['quick', 'kids'] },

  { id: 'r84', name: 'Red Lentil Soup', category: 'pareve', prepTime: 40, servings: 4,
    image: 'https://images.unsplash.com/photo-1547592166-23acbe3b624b?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p57', quantity: 1, unit: 'pack' }, { productId: 'p21', quantity: 0.3, unit: 'kg' }, { productId: 'p19', quantity: 0.2, unit: 'kg' }, { productId: 'p14', quantity: 0.05, unit: 'liter' }],
    instructions: ['Sauté onion/carrot', 'Add lentils and water', 'Cook until soft', 'Blend'], tags: ['winter', 'vegan'] },

  { id: 'r85', name: 'Gnocchi Mushroom Cream', category: 'dairy', prepTime: 20, servings: 4,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p76', quantity: 2, unit: 'pack' }, { productId: 'p27', quantity: 2, unit: 'pack' }, { productId: 'p60', quantity: 1, unit: 'unit' }, { productId: 'p53', quantity: 0.2, unit: 'pack' }],
    instructions: ['Sauté mushrooms in butter', 'Add cream', 'Toss with cooked gnocchi'], tags: ['indulgent', 'vegetarian'] },

  { id: 'r86', name: 'Pita Pizza', category: 'dairy', prepTime: 15, servings: 4,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p45', quantity: 1, unit: 'pack' }, { productId: 'p63', quantity: 0.5, unit: 'unit' }, { productId: 'p61', quantity: 1, unit: 'pack' }, { productId: 'p74', quantity: 0.2, unit: 'pack' }],
    instructions: ['Spread sauce on pita', 'Top with cheese/toppings', 'Bake'], tags: ['kids', 'quick'] },
    
  { id: 'r87', name: 'Cauliflower Steaks', category: 'pareve', prepTime: 40, servings: 4,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p26', quantity: 2, unit: 'unit' }, { productId: 'p14', quantity: 0.1, unit: 'liter' }, { productId: 'p39', quantity: 0.5, unit: 'unit' }, { productId: 'p41', quantity: 0.2, unit: 'kg' }],
    instructions: ['Slice cauliflower thick', 'Roast with oil', 'Drizzle tahini'], tags: ['vegan', 'light'] },

  { id: 'r88', name: 'Sweet Potato & Lentil Curry', category: 'pareve', prepTime: 45, servings: 4,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p28', quantity: 0.8, unit: 'kg' }, { productId: 'p57', quantity: 1, unit: 'pack' }, { productId: 'p62', quantity: 1, unit: 'unit' }, { productId: 'p65', quantity: 0.5, unit: 'pack' }],
    instructions: ['Cook lentils and sweet potato', 'Add coconut milk', 'Serve with bulgur'], tags: ['vegan', 'comfort'] },

  { id: 'r89', name: 'Tofu Schnitzel', category: 'pareve', prepTime: 30, servings: 3,
    image: 'https://images.unsplash.com/photo-1542528180-0c7956098045?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p6', quantity: 2, unit: 'pack' }, { productId: 'p49', quantity: 1, unit: 'pack' }, { productId: 'p38', quantity: 0.2, unit: 'unit' }, { productId: 'p20', quantity: 0.5, unit: 'kg' }],
    instructions: ['Slice tofu', 'Marinate soy', 'Bread and fry', 'Serve with chips'], tags: ['vegan', 'kids'] },
    
  { id: 'r90', name: 'Rice with Peas & Carrots', category: 'pareve', prepTime: 25, servings: 4,
    image: 'https://images.unsplash.com/photo-1594221708779-94832f4320d1?auto=format&fit=crop&w=800&q=80',
    ingredients: [{ productId: 'p8', quantity: 0.5, unit: 'kg' }, { productId: 'p73', quantity: 0.5, unit: 'pack' }, { productId: 'p21', quantity: 0.3, unit: 'kg' }, { productId: 'p19', quantity: 0.2, unit: 'kg' }],
    instructions: ['Fry onion/carrot', 'Add rice and peas', 'Cook together'], tags: ['side', 'simple'] },
];
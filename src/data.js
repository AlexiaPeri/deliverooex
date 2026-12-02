export const TAX_RATE = 0.1; // 10% (TVA restauration / vente à emporter en France)

export const deliveryInfo = {
  etaMin: 25,
  etaMax: 35, // average delivery estimate, in minutes
};

// `nutrition` holds made-up demo values standing in for the AI estimates described in the spec.
// Percentages are shares of total calories; protein and fiber are in grams.
export const dishes = [
  { id: 1, name: "Bruschetta", description: "Toasted bread with tomatoes, garlic and fresh basil", price: 6.5, category: "Starters", emoji: "🍞",
    nutrition: { kcal: 280, protein: 8, carbsPct: 55, fatPct: 33, satFatPct: 6, fiber: 3, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.82 } },
  { id: 2, name: "Soup of the Day", description: "Ask your waiter for today's homemade soup", price: 5.0, category: "Starters", emoji: "🍲",
    nutrition: { kcal: 220, protein: 7, carbsPct: 50, fatPct: 35, satFatPct: 9, fiber: 4, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.35 } },
  { id: 3, name: "Garlic Prawns", description: "Sautéed king prawns in garlic butter and white wine", price: 9.5, category: "Starters", emoji: "🦐",
    nutrition: { kcal: 340, protein: 28, carbsPct: 6, fatPct: 61, satFatPct: 28, fiber: 1, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.84 } },
  { id: 4, name: "Caesar Salad", description: "Romaine lettuce, parmesan, croutons and Caesar dressing", price: 7.0, category: "Starters", emoji: "🥗",
    nutrition: { kcal: 480, protein: 16, carbsPct: 17, fatPct: 70, satFatPct: 15, fiber: 3, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.86 } },
  { id: 5, name: "Classic Burger", description: "Beef patty, cheddar, lettuce, tomato and pickles", price: 14.0, category: "Mains", emoji: "🍔",
    nutrition: { kcal: 850, protein: 42, carbsPct: 29, fatPct: 51, satFatPct: 20, fiber: 3, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.83 } },
  { id: 6, name: "Grilled Salmon", description: "Atlantic salmon with lemon butter sauce and seasonal vegetables", price: 18.5, category: "Mains", emoji: "🐟",
    nutrition: { kcal: 620, protein: 40, carbsPct: 18, fatPct: 56, satFatPct: 17, fiber: 5, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.85 } },
  { id: 7, name: "Margherita Pizza", description: "San Marzano tomato sauce, fresh mozzarella and basil", price: 13.0, category: "Mains", emoji: "🍕",
    nutrition: { kcal: 820, protein: 34, carbsPct: 50, fatPct: 33, satFatPct: 15, fiber: 4, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.88 } },
  { id: 8, name: "Mushroom Risotto", description: "Arborio rice with wild mushrooms, white wine and parmesan", price: 15.0, category: "Mains", emoji: "🍚",
    nutrition: { kcal: 690, protein: 18, carbsPct: 57, fatPct: 33, satFatPct: 16, fiber: 3, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.76 } },
  { id: 9, name: "Chicken Tikka Masala", description: "Tender chicken in a rich tomato and cream sauce with rice", price: 16.0, category: "Mains", emoji: "🍛",
    nutrition: { kcal: 880, protein: 45, carbsPct: 38, fatPct: 42, satFatPct: 18, fiber: 5, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.74 } },
  { id: 10, name: "Chocolate Lava Cake", description: "Warm chocolate cake with a molten centre and vanilla ice cream", price: 7.5, category: "Desserts", emoji: "🍫",
    nutrition: { kcal: 610, protein: 8, carbsPct: 46, fatPct: 49, satFatPct: 28, fiber: 3, fried: false, addedSugar: true, fruitJuice: false, confidence: 0.85 } },
  { id: 11, name: "Crème Brûlée", description: "Classic French vanilla custard with a caramelised sugar crust", price: 6.5, category: "Desserts", emoji: "🍮",
    nutrition: { kcal: 420, protein: 6, carbsPct: 34, fatPct: 60, satFatPct: 35, fiber: 0, fried: false, addedSugar: true, fruitJuice: false, confidence: 0.87 } },
  { id: 12, name: "Tiramisu", description: "Italian coffee-soaked ladyfingers with mascarpone cream", price: 7.0, category: "Desserts", emoji: "☕",
    nutrition: { kcal: 470, protein: 9, carbsPct: 42, fatPct: 50, satFatPct: 29, fiber: 1, fried: false, addedSugar: true, fruitJuice: false, confidence: 0.84 } },
  { id: 13, name: "Chicken Quinoa Bowl", description: "Grilled chicken, quinoa, roasted vegetables and herb dressing", price: 13.5, category: "Mains", emoji: "🥙",
    nutrition: { kcal: 620, protein: 35, carbsPct: 49, fatPct: 28, satFatPct: 6, fiber: 9, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.88 } },
  { id: 14, name: "Turkey & Brown Rice Plate", description: "Grilled turkey breast, brown rice, black beans and greens", price: 15.5, category: "Mains", emoji: "🍗",
    nutrition: { kcal: 780, protein: 52, carbsPct: 49, fatPct: 24, satFatPct: 6, fiber: 10, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.86 } },
  { id: 15, name: "Beef & Sweet Potato Bowl", description: "Lean beef, sweet potato, chickpeas and spinach", price: 16.5, category: "Mains", emoji: "🥘",
    nutrition: { kcal: 720, protein: 45, carbsPct: 48, fatPct: 27, satFatPct: 9, fiber: 8, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.81 } },
  { id: 16, name: "Cod with Lentils", description: "Oven-baked cod on green lentils with lemon and parsley", price: 17.0, category: "Mains", emoji: "🐠",
    nutrition: { kcal: 460, protein: 42, carbsPct: 40, fatPct: 23, satFatPct: 4, fiber: 11, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.89 } },
  { id: 17, name: "Tofu & Edamame Salad", description: "Marinated tofu, edamame, crunchy vegetables and sesame", price: 9.0, category: "Starters", emoji: "🥬",
    nutrition: { kcal: 390, protein: 26, carbsPct: 43, fatPct: 30, satFatPct: 5, fiber: 9, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.83 } },
  { id: 18, name: "Chicken Hummus Salad", description: "Chicken, hummus, bulgur, cucumber and tomatoes", price: 10.5, category: "Starters", emoji: "🥒",
    nutrition: { kcal: 540, protein: 32, carbsPct: 46, fatPct: 30, satFatPct: 5, fiber: 10, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.85 } },
  { id: 19, name: "Crispy Chicken Grain Bowl", description: "Fried chicken, mixed grains and slaw", price: 14.5, category: "Mains", emoji: "🍱",
    nutrition: { kcal: 680, protein: 40, carbsPct: 48, fatPct: 28, satFatPct: 8, fiber: 7, fried: true, addedSugar: false, fruitJuice: false, confidence: 0.86 } },
  { id: 20, name: "Green Detox Smoothie", description: "Apple, spinach, cucumber and ginger, blended", price: 6.0, category: "Desserts", emoji: "🥤",
    nutrition: { kcal: 360, protein: 6, carbsPct: 80, fatPct: 12, satFatPct: 3, fiber: 7, fried: false, addedSugar: false, fruitJuice: true, confidence: 0.90 } },
  { id: 21, name: "Chef's Surprise Bowl", description: "A changing mix chosen by the kitchen", price: 12.0, category: "Mains", emoji: "🥣",
    nutrition: { kcal: 680, protein: 38, carbsPct: 49, fatPct: 28, satFatPct: 7, fiber: 8, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.45 } },
];

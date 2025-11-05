export const API_BASE_URL = 'https://world.openfoodfacts.org/api/v2';

export const COLORS = {
  primary: '#6200ee',
  accent: '#03dac4',
  error: '#b00020',
  background: '#f5f5f5',
  surface: '#ffffff',
  text: '#000000',
  
  // Health Score Colors
  healthExcellent: '#4caf50', // 8-10
  healthGood: '#8bc34a',      // 6-7
  healthFair: '#ffeb3b',      // 4-5
  healthPoor: '#ff9800',      // 2-3
  healthBad: '#f44336',       // 1
  
  // Warning Colors
  warningHigh: '#f44336',
  warningModerate: '#ff9800',
  warningLow: '#4caf50',
};

export const DARK_COLORS = {
  primary: '#bb86fc',
  accent: '#03dac4',
  error: '#cf6679',
  background: '#121212',
  surface: '#1e1e1e',
  text: '#ffffff',
  
  // Same health score colors work in dark mode
  healthExcellent: '#4caf50',
  healthGood: '#8bc34a',
  healthFair: '#ffeb3b',
  healthPoor: '#ff9800',
  healthBad: '#f44336',
  
  warningHigh: '#f44336',
  warningModerate: '#ff9800',
  warningLow: '#4caf50',
};

// Additive Categories (harmful additives)
export const HARMFUL_ADDITIVES = [
  'E102', 'E104', 'E110', 'E122', 'E124', 'E129', // Artificial colors
  'E211', 'E220', 'E221', 'E222', 'E223', 'E224', // Preservatives
  'E621', 'E622', 'E623', 'E624', 'E625', // MSG variants
  'E951', 'E952', // Artificial sweeteners
];

export const MODERATE_ADDITIVES = [
  'E330', 'E331', 'E332', // Citric acid variants
  'E471', 'E472', // Fatty acid esters
  'E322', // Lecithin
];

// Allergen keywords
export const ALLERGEN_KEYWORDS = [
  'milk', 'eggs', 'fish', 'shellfish', 'tree nuts', 'peanuts', 
  'wheat', 'soybeans', 'gluten', 'lactose', 'sesame'
];

// Dietary restriction keywords
export const DIETARY_KEYWORDS = {
  vegan: ['milk', 'eggs', 'honey', 'gelatin', 'whey', 'casein'],
  vegetarian: ['meat', 'fish', 'chicken', 'beef', 'pork', 'gelatin'],
  glutenFree: ['wheat', 'barley', 'rye', 'malt', 'gluten'],
  keto: ['sugar', 'flour', 'rice', 'bread', 'pasta'],
};

// Health score thresholds (per 100g)
export const NUTRIENT_THRESHOLDS = {
  sugar: {
    low: 5,
    moderate: 12.5,
    high: 22.5,
  },
  sodium: {
    low: 120,
    moderate: 400,
    high: 800,
  },
  fiber: {
    low: 3,
    moderate: 6,
    high: 10,
  },
  protein: {
    low: 5,
    moderate: 10,
    high: 20,
  },
  saturatedFat: {
    low: 1.5,
    moderate: 5,
    high: 10,
  },
};

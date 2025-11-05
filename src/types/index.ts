// Product Types
export interface Product {
  code: string;
  product_name: string;
  brands: string;
  image_url?: string;
  image_front_url?: string;
  nutriments: Nutriments;
  ingredients_text?: string;
  ingredients?: Ingredient[];
  additives_tags?: string[];
  allergens_tags?: string[];
  nova_group?: number; // 1-4 (processing level)
  nutrition_grade_fr?: string; // a-e (Nutri-Score)
  ecoscore_grade?: string;
  nutriscore_score?: number;
  scannedAt?: number;
  healthScore?: number;
}

export interface Nutriments {
  energy_100g?: number;
  energy_value?: number;
  'energy-kcal_100g'?: number;
  proteins_100g?: number;
  carbohydrates_100g?: number;
  sugars_100g?: number;
  fat_100g?: number;
  'saturated-fat_100g'?: number;
  fiber_100g?: number;
  sodium_100g?: number;
  salt_100g?: number;
  calcium_100g?: number;
  iron_100g?: number;
  'vitamin-a_100g'?: number;
  'vitamin-c_100g'?: number;
  'vitamin-d_100g'?: number;
}

export interface Ingredient {
  id?: string;
  text: string;
  vegan?: string;
  vegetarian?: string;
  percent_estimate?: number;
}

// Open Food Facts API Response
export interface OpenFoodFactsResponse {
  status: number;
  status_verbose: string;
  code: string;
  product?: Product;
}

// User Preferences
export interface UserPreferences {
  vegan: boolean;
  vegetarian: boolean;
  glutenFree: boolean;
  diabeticFriendly: boolean;
  lowSodium: boolean;
  keto: boolean;
  voiceFeedback: boolean;
  darkMode: boolean;
  language: string;
}

// Scan History
export interface ScanHistoryItem {
  id: string;
  product: Product;
  scannedAt: number;
  healthScore: number;
}

// Health Analysis
export interface HealthAnalysis {
  healthScore: number; // 1-10
  scoreBreakdown: {
    sugarScore: number;
    sodiumScore: number;
    fiberScore: number;
    additivesScore: number;
    processingScore: number;
    proteinScore: number;
  };
  warnings: Warning[];
  recommendations: string[];
}

export interface Warning {
  type: 'high' | 'moderate' | 'low';
  category: string;
  message: string;
  color: string;
}

// Navigation Types
export type RootStackParamList = {
  MainTabs: undefined;
  ProductDetails: { product: Product; healthAnalysis: HealthAnalysis };
  Scanner: undefined;
};

export type MainTabParamList = {
  Scanner: undefined;
  History: undefined;
  Preferences: undefined;
};

// Barcode Scanner
export interface BarcodeScanResult {
  type: string;
  data: string;
}

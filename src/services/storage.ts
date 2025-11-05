import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScanHistoryItem, UserPreferences, Product } from '../types';

const HISTORY_KEY = '@scan_history';
const PREFERENCES_KEY = '@user_preferences';
const CACHE_KEY = '@product_cache';

// Scan History Management
export const saveScanToHistory = async (
  product: Product,
  healthScore: number
): Promise<void> => {
  try {
    const history = await getScanHistory();
    
    const newItem: ScanHistoryItem = {
      id: `${product.code}_${Date.now()}`,
      product,
      scannedAt: Date.now(),
      healthScore,
    };
    
    // Add to beginning of array and limit to 100 items
    const updatedHistory = [newItem, ...history].slice(0, 100);
    
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error saving scan to history:', error);
  }
};

export const getScanHistory = async (): Promise<ScanHistoryItem[]> => {
  try {
    const historyJson = await AsyncStorage.getItem(HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error('Error getting scan history:', error);
    return [];
  }
};

export const clearScanHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing scan history:', error);
  }
};

export const deleteScanFromHistory = async (id: string): Promise<void> => {
  try {
    const history = await getScanHistory();
    const updatedHistory = history.filter(item => item.id !== id);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error deleting scan from history:', error);
  }
};

// User Preferences Management
export const saveUserPreferences = async (
  preferences: UserPreferences
): Promise<void> => {
  try {
    await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  } catch (error) {
    console.error('Error saving user preferences:', error);
  }
};

export const getUserPreferences = async (): Promise<UserPreferences> => {
  try {
    const preferencesJson = await AsyncStorage.getItem(PREFERENCES_KEY);
    
    if (preferencesJson) {
      return JSON.parse(preferencesJson);
    }
    
    // Default preferences
    return {
      vegan: false,
      vegetarian: false,
      glutenFree: false,
      diabeticFriendly: false,
      lowSodium: false,
      keto: false,
      voiceFeedback: false,
      darkMode: false,
      language: 'en',
    };
  } catch (error) {
    console.error('Error getting user preferences:', error);
    return {
      vegan: false,
      vegetarian: false,
      glutenFree: false,
      diabeticFriendly: false,
      lowSodium: false,
      keto: false,
      voiceFeedback: false,
      darkMode: false,
      language: 'en',
    };
  }
};

// Product Cache for Offline Mode
export const cacheProduct = async (product: Product): Promise<void> => {
  try {
    const cache = await getProductCache();
    cache[product.code] = product;
    
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error('Error caching product:', error);
  }
};

export const getProductCache = async (): Promise<{ [key: string]: Product }> => {
  try {
    const cacheJson = await AsyncStorage.getItem(CACHE_KEY);
    return cacheJson ? JSON.parse(cacheJson) : {};
  } catch (error) {
    console.error('Error getting product cache:', error);
    return {};
  }
};

export const getCachedProduct = async (barcode: string): Promise<Product | null> => {
  try {
    const cache = await getProductCache();
    return cache[barcode] || null;
  } catch (error) {
    console.error('Error getting cached product:', error);
    return null;
  }
};

export const clearCache = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(CACHE_KEY);
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};

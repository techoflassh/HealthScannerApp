import axios from 'axios';
import { OpenFoodFactsResponse, Product } from '../types';
import { API_BASE_URL } from '../constants';

export const fetchProductByBarcode = async (barcode: string): Promise<Product | null> => {
  try {
    const response = await axios.get<OpenFoodFactsResponse>(
      `${API_BASE_URL}/product/${barcode}.json`
    );
    
    if (response.data.status === 1 && response.data.product) {
      return {
        ...response.data.product,
        code: barcode,
        scannedAt: Date.now(),
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw new Error('Failed to fetch product information');
  }
};

export const searchProducts = async (query: string): Promise<Product[]> => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/search?search_terms=${encodeURIComponent(query)}&page_size=20&json=1`
    );
    
    return response.data.products || [];
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
};

// Find healthier alternatives
export const findHealthierAlternatives = async (
  product: Product,
  currentHealthScore: number
): Promise<Product[]> => {
  try {
    // Search for similar products in the same category
    const searchTerm = product.product_name || product.brands || '';
    const response = await axios.get(
      `${API_BASE_URL}/search?search_terms=${encodeURIComponent(searchTerm)}&page_size=10&json=1`
    );
    
    const alternatives = response.data.products || [];
    
    // Filter to show only products with better nutrition grade
    return alternatives.filter((alt: Product) => {
      if (!alt.nutrition_grade_fr || !product.nutrition_grade_fr) return false;
      return alt.nutrition_grade_fr < product.nutrition_grade_fr;
    });
  } catch (error) {
    console.error('Error finding alternatives:', error);
    return [];
  }
};

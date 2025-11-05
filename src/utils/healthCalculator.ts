import { Product, HealthAnalysis, Warning } from '../types';
import { NUTRIENT_THRESHOLDS, HARMFUL_ADDITIVES, MODERATE_ADDITIVES, COLORS } from '../constants';

export const calculateHealthScore = (product: Product): HealthAnalysis => {
  const nutriments = product.nutriments;
  
  // Initialize scores
  let sugarScore = 10;
  let sodiumScore = 10;
  let fiberScore = 0;
  let additivesScore = 10;
  let processingScore = 10;
  let proteinScore = 0;
  
  const warnings: Warning[] = [];
  const recommendations: string[] = [];
  
  // 1. Sugar Score (penalty for high sugar)
  const sugar = nutriments?.sugars_100g || 0;
  if (sugar > NUTRIENT_THRESHOLDS.sugar.high) {
    sugarScore = 1;
    warnings.push({
      type: 'high',
      category: 'Sugar',
      message: `Very high sugar content: ${sugar.toFixed(1)}g per 100g`,
      color: COLORS.warningHigh,
    });
  } else if (sugar > NUTRIENT_THRESHOLDS.sugar.moderate) {
    sugarScore = 4;
    warnings.push({
      type: 'moderate',
      category: 'Sugar',
      message: `Moderate sugar content: ${sugar.toFixed(1)}g per 100g`,
      color: COLORS.warningModerate,
    });
  } else if (sugar > NUTRIENT_THRESHOLDS.sugar.low) {
    sugarScore = 7;
  } else {
    sugarScore = 10;
    recommendations.push('Low sugar content - great choice!');
  }
  
  // 2. Sodium Score (penalty for high sodium)
  const sodium = nutriments?.sodium_100g || 0;
  const sodiumMg = sodium * 1000; // Convert to mg
  
  if (sodiumMg > NUTRIENT_THRESHOLDS.sodium.high) {
    sodiumScore = 1;
    warnings.push({
      type: 'high',
      category: 'Sodium',
      message: `Very high sodium: ${sodiumMg.toFixed(0)}mg per 100g`,
      color: COLORS.warningHigh,
    });
  } else if (sodiumMg > NUTRIENT_THRESHOLDS.sodium.moderate) {
    sodiumScore = 5;
    warnings.push({
      type: 'moderate',
      category: 'Sodium',
      message: `Moderate sodium: ${sodiumMg.toFixed(0)}mg per 100g`,
      color: COLORS.warningModerate,
    });
  } else if (sodiumMg > NUTRIENT_THRESHOLDS.sodium.low) {
    sodiumScore = 8;
  } else {
    sodiumScore = 10;
    recommendations.push('Low sodium - heart-healthy option!');
  }
  
  // 3. Fiber Score (bonus for high fiber)
  const fiber = nutriments?.fiber_100g || 0;
  if (fiber >= NUTRIENT_THRESHOLDS.fiber.high) {
    fiberScore = 10;
    recommendations.push('Excellent fiber content - aids digestion!');
  } else if (fiber >= NUTRIENT_THRESHOLDS.fiber.moderate) {
    fiberScore = 7;
    recommendations.push('Good fiber content!');
  } else if (fiber >= NUTRIENT_THRESHOLDS.fiber.low) {
    fiberScore = 4;
  } else {
    fiberScore = 0;
    warnings.push({
      type: 'low',
      category: 'Fiber',
      message: 'Low fiber content',
      color: COLORS.warningModerate,
    });
  }
  
  // 4. Protein Score (bonus for high protein)
  const protein = nutriments?.proteins_100g || 0;
  if (protein >= NUTRIENT_THRESHOLDS.protein.high) {
    proteinScore = 10;
    recommendations.push('High protein - excellent for muscle building!');
  } else if (protein >= NUTRIENT_THRESHOLDS.protein.moderate) {
    proteinScore = 7;
    recommendations.push('Good protein content!');
  } else if (protein >= NUTRIENT_THRESHOLDS.protein.low) {
    proteinScore = 3;
  } else {
    proteinScore = 0;
  }
  
  // 5. Additives Score (penalty for additives)
  const additives = product.additives_tags || [];
  const harmfulCount = additives.filter(additive => 
    HARMFUL_ADDITIVES.some(harmful => additive.includes(harmful))
  ).length;
  
  const moderateCount = additives.filter(additive => 
    MODERATE_ADDITIVES.some(moderate => additive.includes(moderate))
  ).length;
  
  if (harmfulCount > 3) {
    additivesScore = 1;
    warnings.push({
      type: 'high',
      category: 'Additives',
      message: `Contains ${harmfulCount} potentially harmful additives`,
      color: COLORS.warningHigh,
    });
  } else if (harmfulCount > 0) {
    additivesScore = 4;
    warnings.push({
      type: 'moderate',
      category: 'Additives',
      message: `Contains ${harmfulCount} additives to watch`,
      color: COLORS.warningModerate,
    });
  } else if (moderateCount > 2) {
    additivesScore = 7;
  } else if (additives.length === 0) {
    additivesScore = 10;
    recommendations.push('No additives - natural product!');
  } else {
    additivesScore = 9;
  }
  
  // 6. Processing Score (based on NOVA group)
  const novaGroup = product.nova_group || 1;
  switch (novaGroup) {
    case 1:
      processingScore = 10;
      recommendations.push('Minimally processed food!');
      break;
    case 2:
      processingScore = 8;
      break;
    case 3:
      processingScore = 5;
      warnings.push({
        type: 'moderate',
        category: 'Processing',
        message: 'Processed food - consume in moderation',
        color: COLORS.warningModerate,
      });
      break;
    case 4:
      processingScore = 2;
      warnings.push({
        type: 'high',
        category: 'Processing',
        message: 'Ultra-processed food - limit consumption',
        color: COLORS.warningHigh,
      });
      break;
  }
  
  // Calculate overall health score (weighted average)
  const healthScore = Math.round(
    (sugarScore * 0.2 +
     sodiumScore * 0.2 +
     fiberScore * 0.15 +
     proteinScore * 0.15 +
     additivesScore * 0.15 +
     processingScore * 0.15)
  );
  
  // Ensure score is between 1-10
  const finalScore = Math.max(1, Math.min(10, healthScore));
  
  // Add allergen warnings
  if (product.allergens_tags && product.allergens_tags.length > 0) {
    const allergenList = product.allergens_tags
      .map(tag => tag.replace('en:', '').replace('-', ' '))
      .join(', ');
    warnings.push({
      type: 'high',
      category: 'Allergens',
      message: `Contains: ${allergenList}`,
      color: COLORS.warningHigh,
    });
  }
  
  return {
    healthScore: finalScore,
    scoreBreakdown: {
      sugarScore,
      sodiumScore,
      fiberScore,
      additivesScore,
      processingScore,
      proteinScore,
    },
    warnings,
    recommendations,
  };
};

export const getHealthScoreColor = (score: number): string => {
  if (score >= 8) return COLORS.healthExcellent;
  if (score >= 6) return COLORS.healthGood;
  if (score >= 4) return COLORS.healthFair;
  if (score >= 2) return COLORS.healthPoor;
  return COLORS.healthBad;
};

export const getHealthScoreLabel = (score: number): string => {
  if (score >= 8) return 'Excellent';
  if (score >= 6) return 'Good';
  if (score >= 4) return 'Fair';
  if (score >= 2) return 'Poor';
  return 'Avoid';
};

export const getNutritionGradeColor = (grade?: string): string => {
  if (!grade) return COLORS.text;
  switch (grade.toLowerCase()) {
    case 'a': return COLORS.healthExcellent;
    case 'b': return COLORS.healthGood;
    case 'c': return COLORS.healthFair;
    case 'd': return COLORS.healthPoor;
    case 'e': return COLORS.healthBad;
    default: return COLORS.text;
  }
};

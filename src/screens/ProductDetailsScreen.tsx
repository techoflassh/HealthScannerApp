import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Share,
  Dimensions,
} from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { RootStackParamList } from '../types';
import { COLORS } from '../constants';
import { getHealthScoreColor, getHealthScoreLabel, getNutritionGradeColor } from '../utils/healthCalculator';
import { useAppContext } from '../context/AppContext';

type ProductDetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

const { width } = Dimensions.get('window');

const ProductDetailsScreen: React.FC = () => {
  const route = useRoute<ProductDetailsRouteProp>();
  const navigation = useNavigation();
  const { product, healthAnalysis } = route.params;
  const { preferences } = useAppContext();
  const [showFullIngredients, setShowFullIngredients] = useState(false);

  const shareProduct = async () => {
    try {
      const message = `${product.product_name || 'Product'}\n` +
        `Brand: ${product.brands || 'Unknown'}\n` +
        `Health Score: ${healthAnalysis.healthScore}/10 (${getHealthScoreLabel(healthAnalysis.healthScore)})\n` +
        `Scanned with Health Scanner App`;

      await Share.share({
        message,
        title: 'Share Product',
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const speakDetails = () => {
    const text = `${product.product_name || 'Product'}. ` +
      `Health score: ${healthAnalysis.healthScore} out of 10. ` +
      `${healthAnalysis.recommendations.join('. ')}`;
    Speech.speak(text);
  };

  const renderHealthScore = () => {
    const score = healthAnalysis.healthScore;
    const color = getHealthScoreColor(score);
    const label = getHealthScoreLabel(score);

    return (
      <View style={styles.healthScoreCard}>
        <Text style={styles.cardTitle}>Health Score</Text>
        <View style={styles.scoreContainer}>
          <View style={[styles.scoreCircle, { borderColor: color }]}>
            <Text style={[styles.scoreValue, { color }]}>{score}</Text>
            <Text style={styles.scoreMax}>/10</Text>
          </View>
          <View style={styles.scoreInfo}>
            <Text style={[styles.scoreLabel, { color }]}>{label}</Text>
            {product.nutrition_grade_fr && (
              <View style={styles.nutriScoreContainer}>
                <Text style={styles.nutriScoreLabel}>Nutri-Score:</Text>
                <View
                  style={[
                    styles.nutriScoreBadge,
                    { backgroundColor: getNutritionGradeColor(product.nutrition_grade_fr) },
                  ]}
                >
                  <Text style={styles.nutriScoreText}>
                    {product.nutrition_grade_fr.toUpperCase()}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>
      </View>
    );
  };

  const renderNutritionFacts = () => {
    const n = product.nutriments;

    return (
      <View style={styles.nutritionCard}>
        <Text style={styles.cardTitle}>Nutrition Facts (per 100g)</Text>
        <View style={styles.nutritionGrid}>
          {n['energy-kcal_100g'] && (
            <NutritionItem label="Calories" value={`${n['energy-kcal_100g'].toFixed(0)} kcal`} />
          )}
          {n.proteins_100g !== undefined && (
            <NutritionItem label="Protein" value={`${n.proteins_100g.toFixed(1)}g`} />
          )}
          {n.carbohydrates_100g !== undefined && (
            <NutritionItem label="Carbs" value={`${n.carbohydrates_100g.toFixed(1)}g`} />
          )}
          {n.sugars_100g !== undefined && (
            <NutritionItem label="Sugar" value={`${n.sugars_100g.toFixed(1)}g`} />
          )}
          {n.fat_100g !== undefined && (
            <NutritionItem label="Fat" value={`${n.fat_100g.toFixed(1)}g`} />
          )}
          {n['saturated-fat_100g'] !== undefined && (
            <NutritionItem label="Saturated Fat" value={`${n['saturated-fat_100g'].toFixed(1)}g`} />
          )}
          {n.fiber_100g !== undefined && (
            <NutritionItem label="Fiber" value={`${n.fiber_100g.toFixed(1)}g`} />
          )}
          {n.sodium_100g !== undefined && (
            <NutritionItem label="Sodium" value={`${(n.sodium_100g * 1000).toFixed(0)}mg`} />
          )}
        </View>
      </View>
    );
  };

  const renderWarnings = () => {
    if (healthAnalysis.warnings.length === 0) return null;

    return (
      <View style={styles.warningsCard}>
        <Text style={styles.cardTitle}>Health Warnings</Text>
        {healthAnalysis.warnings.map((warning, index) => (
          <View key={index} style={[styles.warningItem, { borderLeftColor: warning.color }]}>
            <MaterialIcons
              name={
                warning.type === 'high'
                  ? 'warning'
                  : warning.type === 'moderate'
                  ? 'info'
                  : 'check-circle'
              }
              size={20}
              color={warning.color}
            />
            <View style={styles.warningContent}>
              <Text style={styles.warningCategory}>{warning.category}</Text>
              <Text style={styles.warningMessage}>{warning.message}</Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  const renderRecommendations = () => {
    if (healthAnalysis.recommendations.length === 0) return null;

    return (
      <View style={styles.recommendationsCard}>
        <Text style={styles.cardTitle}>Positive Highlights</Text>
        {healthAnalysis.recommendations.map((rec, index) => (
          <View key={index} style={styles.recommendationItem}>
            <MaterialIcons name="check-circle" size={20} color={COLORS.healthExcellent} />
            <Text style={styles.recommendationText}>{rec}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderIngredients = () => {
    if (!product.ingredients_text) return null;

    const text = product.ingredients_text;
    const displayText = showFullIngredients ? text : text.substring(0, 200);

    return (
      <View style={styles.ingredientsCard}>
        <Text style={styles.cardTitle}>Ingredients</Text>
        <Text style={styles.ingredientsText}>
          {displayText}
          {text.length > 200 && !showFullIngredients && '...'}
        </Text>
        {text.length > 200 && (
          <TouchableOpacity onPress={() => setShowFullIngredients(!showFullIngredients)}>
            <Text style={styles.showMoreText}>
              {showFullIngredients ? 'Show Less' : 'Show More'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderProcessingLevel = () => {
    if (!product.nova_group) return null;

    const novaLabels = {
      1: 'Unprocessed or minimally processed',
      2: 'Processed culinary ingredients',
      3: 'Processed foods',
      4: 'Ultra-processed foods',
    };

    const novaColors = {
      1: COLORS.healthExcellent,
      2: COLORS.healthGood,
      3: COLORS.healthPoor,
      4: COLORS.healthBad,
    };

    return (
      <View style={styles.processingCard}>
        <Text style={styles.cardTitle}>Processing Level</Text>
        <View style={styles.processingContent}>
          <View
            style={[
              styles.processingBadge,
              { backgroundColor: novaColors[product.nova_group as keyof typeof novaColors] },
            ]}
          >
            <Text style={styles.processingGroup}>NOVA {product.nova_group}</Text>
          </View>
          <Text style={styles.processingLabel}>
            {novaLabels[product.nova_group as keyof typeof novaLabels]}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Product Header */}
        <View style={styles.header}>
          {product.image_front_url && (
            <Image source={{ uri: product.image_front_url }} style={styles.productImage} />
          )}
          <View style={styles.headerInfo}>
            <Text style={styles.productName}>{product.product_name || 'Unknown Product'}</Text>
            {product.brands && <Text style={styles.brandName}>{product.brands}</Text>}
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={shareProduct} style={styles.iconButton}>
              <MaterialIcons name="share" size={24} color={COLORS.primary} />
            </TouchableOpacity>
            {preferences.voiceFeedback && (
              <TouchableOpacity onPress={speakDetails} style={styles.iconButton}>
                <MaterialIcons name="volume-up" size={24} color={COLORS.primary} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Health Score */}
        {renderHealthScore()}

        {/* Nutrition Facts */}
        {renderNutritionFacts()}

        {/* Warnings */}
        {renderWarnings()}

        {/* Recommendations */}
        {renderRecommendations()}

        {/* Processing Level */}
        {renderProcessingLevel()}

        {/* Ingredients */}
        {renderIngredients()}

        <View style={styles.footer} />
      </ScrollView>
    </View>
  );
};

const NutritionItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.nutritionItem}>
    <Text style={styles.nutritionLabel}>{label}</Text>
    <Text style={styles.nutritionValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: COLORS.surface,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  brandName: {
    fontSize: 14,
    color: '#666',
  },
  headerActions: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
  },
  healthScoreCard: {
    backgroundColor: COLORS.surface,
    margin: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  scoreMax: {
    fontSize: 16,
    color: '#666',
  },
  scoreInfo: {
    marginLeft: 20,
    flex: 1,
  },
  scoreLabel: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  nutriScoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nutriScoreLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  nutriScoreBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  nutriScoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  nutritionCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  nutritionItem: {
    width: '50%',
    padding: 8,
  },
  nutritionLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  nutritionValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  warningsCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  warningItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingLeft: 12,
    borderLeftWidth: 3,
  },
  warningContent: {
    marginLeft: 12,
    flex: 1,
  },
  warningCategory: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  warningMessage: {
    fontSize: 13,
    color: '#666',
  },
  recommendationsCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  recommendationText: {
    marginLeft: 12,
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  ingredientsCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  ingredientsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  showMoreText: {
    fontSize: 14,
    color: COLORS.primary,
    marginTop: 8,
    fontWeight: '600',
  },
  processingCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  processingContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  processingBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  processingGroup: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  processingLabel: {
    marginLeft: 12,
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  footer: {
    height: 24,
  },
});

export default ProductDetailsScreen;

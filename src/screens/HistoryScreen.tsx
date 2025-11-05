import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { MaterialIcons } from '@expo/vector-icons';
import { RootStackParamList, ScanHistoryItem } from '../types';
import { useAppContext } from '../context/AppContext';
import { deleteScanFromHistory } from '../services/storage';
import { calculateHealthScore, getHealthScoreColor, getHealthScoreLabel } from '../utils/healthCalculator';
import { COLORS } from '../constants';

type HistoryScreenNavigationProp = StackNavigationProp<RootStackParamList>;

const HistoryScreen: React.FC = () => {
  const navigation = useNavigation<HistoryScreenNavigationProp>();
  const { scanHistory, refreshHistory } = useAppContext();

  useFocusEffect(
    useCallback(() => {
      refreshHistory();
    }, [])
  );

  const handleItemPress = (item: ScanHistoryItem) => {
    const healthAnalysis = calculateHealthScore(item.product);
    navigation.navigate('ProductDetails', {
      product: item.product,
      healthAnalysis,
    });
  };

  const handleDeleteItem = (id: string) => {
    Alert.alert(
      'Delete Scan',
      'Are you sure you want to remove this item from history?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteScanFromHistory(id);
            await refreshHistory();
          },
        },
      ]
    );
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString();
  };

  const renderItem = ({ item }: { item: ScanHistoryItem }) => {
    const scoreColor = getHealthScoreColor(item.healthScore);
    const scoreLabel = getHealthScoreLabel(item.healthScore);

    return (
      <TouchableOpacity
        style={styles.historyItem}
        onPress={() => handleItemPress(item)}
        activeOpacity={0.7}
      >
        {item.product.image_front_url ? (
          <Image
            source={{ uri: item.product.image_front_url }}
            style={styles.productImage}
          />
        ) : (
          <View style={[styles.productImage, styles.placeholderImage]}>
            <MaterialIcons name="image" size={32} color="#ccc" />
          </View>
        )}

        <View style={styles.itemContent}>
          <Text style={styles.productName} numberOfLines={1}>
            {item.product.product_name || 'Unknown Product'}
          </Text>
          {item.product.brands && (
            <Text style={styles.brandName} numberOfLines={1}>
              {item.product.brands}
            </Text>
          )}
          <View style={styles.itemFooter}>
            <View style={styles.scoreContainer}>
              <View style={[styles.scoreBadge, { backgroundColor: scoreColor }]}>
                <Text style={styles.scoreText}>{item.healthScore}</Text>
              </View>
              <Text style={[styles.scoreLabel, { color: scoreColor }]}>
                {scoreLabel}
              </Text>
            </View>
            <Text style={styles.dateText}>{formatDate(item.scannedAt)}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteItem(item.id)}
        >
          <MaterialIcons name="delete" size={24} color={COLORS.error} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialIcons name="history" size={80} color="#ccc" />
      <Text style={styles.emptyTitle}>No Scan History</Text>
      <Text style={styles.emptySubtitle}>
        Start scanning products to see your history here
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={scanHistory}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={scanHistory.length === 0 ? styles.emptyContainer : undefined}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  historyItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  placeholderImage: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  brandName: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  scoreText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  scoreLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  dateText: {
    fontSize: 12,
    color: '#999',
  },
  deleteButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 12,
  },
  emptyContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default HistoryScreen;

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ActivityIndicator, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { fetchProductByBarcode } from '../services/api';
import { saveScanToHistory, cacheProduct, getCachedProduct } from '../services/storage';
import { calculateHealthScore } from '../utils/healthCalculator';
import { useAppContext } from '../context/AppContext';
import { COLORS } from '../constants';

type ScannerScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Scanner'>;

const ScannerScreen: React.FC = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [torchEnabled, setTorchEnabled] = useState(false);
  const navigation = useNavigation<ScannerScreenNavigationProp>();
  const { preferences, refreshHistory } = useAppContext();

  const handleBarCodeScanned = async ({ data }: { type: string; data: string }) => {
    if (scanned || loading) return;

    setScanned(true);
    setLoading(true);

    // Haptic feedback
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    try {
      // Try to get from cache first (offline mode)
      let product = await getCachedProduct(data);

      // If not in cache, fetch from API
      if (!product) {
        product = await fetchProductByBarcode(data);
      }

      if (!product) {
        Alert.alert(
          'Product Not Found',
          `Barcode ${data} not found in database.`,
          [{ text: 'Scan Again', onPress: () => setScanned(false) }]
        );
        setLoading(false);
        return;
      }

      // Calculate health score
      const healthAnalysis = calculateHealthScore(product);

      // Cache the product for offline use
      await cacheProduct(product);

      // Save to history
      await saveScanToHistory(product, healthAnalysis.healthScore);
      await refreshHistory();

      // Voice feedback if enabled
      if (preferences.voiceFeedback) {
        const voiceText = `${product.product_name || 'Product'}. Health score: ${healthAnalysis.healthScore} out of 10.`;
        Speech.speak(voiceText);
      }

      setLoading(false);

      // Navigate to product details
      navigation.navigate('ProductDetails', { product, healthAnalysis });

      // Reset after navigation
      setTimeout(() => setScanned(false), 2000);
    } catch (error) {
      console.error('Error processing barcode:', error);
      Alert.alert(
        'Error',
        'Failed to fetch product information. Please check your internet connection.',
        [{ text: 'Retry', onPress: () => setScanned(false) }]
      );
      setLoading(false);
    }
  };

  const toggleTorch = () => {
    setTorchEnabled(!torchEnabled);
  };

  if (!permission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <MaterialIcons name="camera-alt" size={64} color={COLORS.error} />
        <Text style={styles.errorText}>No access to camera</Text>
        <Text style={styles.errorSubtext}>Please enable camera permissions in settings</Text>
        <TouchableOpacity 
          style={{ marginTop: 20, backgroundColor: COLORS.primary, padding: 12, borderRadius: 8 }}
          onPress={requestPermission}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        enableTorch={torchEnabled}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8', 'upc_a', 'qr'],
        }}
      >
        <View style={styles.overlay}>
          {/* Top section */}
          <View style={styles.topSection}>
            <Text style={styles.title}>Scan Product Barcode</Text>
            <Text style={styles.subtitle}>Position barcode within the frame</Text>
          </View>

          {/* Scanner frame */}
          <View style={styles.scannerFrame}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
            
            {loading && (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color="#fff" />
                <Text style={styles.loadingText}>Analyzing product...</Text>
              </View>
            )}
          </View>

          {/* Bottom section with controls */}
          <View style={styles.bottomSection}>
            <TouchableOpacity
              style={styles.torchButton}
              onPress={toggleTorch}
            >
              <MaterialIcons
                name={torchEnabled ? 'flash-on' : 'flash-off'}
                size={32}
                color="#fff"
              />
              <Text style={styles.torchText}>
                {torchEnabled ? 'Flash On' : 'Flash Off'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  topSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.8,
  },
  scannerFrame: {
    width: 280,
    height: 280,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#fff',
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  loadingOverlay: {
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 12,
    fontSize: 16,
  },
  bottomSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  torchButton: {
    alignItems: 'center',
  },
  torchText: {
    color: '#fff',
    marginTop: 8,
    fontSize: 14,
  },
  errorText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.7,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});

export default ScannerScreen;

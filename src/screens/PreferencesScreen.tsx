import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { clearScanHistory, clearCache } from '../services/storage';
import { COLORS } from '../constants';

const PreferencesScreen: React.FC = () => {
  const { preferences, updatePreferences, refreshHistory, toggleDarkMode, isDarkMode } = useAppContext();

  const handleToggle = (key: keyof typeof preferences) => {
    updatePreferences({
      ...preferences,
      [key]: !preferences[key],
    });
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all scan history? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearScanHistory();
            await refreshHistory();
            Alert.alert('Success', 'Scan history cleared');
          },
        },
      ]
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'Are you sure you want to clear all cached products? You may need internet connection to scan products again.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearCache();
            Alert.alert('Success', 'Product cache cleared');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dietary Restrictions</Text>
        <Text style={styles.sectionSubtitle}>
          Get warnings when scanned products don't match your dietary preferences
        </Text>

        <PreferenceItem
          icon="eco"
          label="Vegan"
          value={preferences.vegan}
          onToggle={() => handleToggle('vegan')}
        />
        <PreferenceItem
          icon="grass"
          label="Vegetarian"
          value={preferences.vegetarian}
          onToggle={() => handleToggle('vegetarian')}
        />
        <PreferenceItem
          icon="grain"
          label="Gluten-Free"
          value={preferences.glutenFree}
          onToggle={() => handleToggle('glutenFree')}
        />
        <PreferenceItem
          icon="favorite"
          label="Diabetic-Friendly"
          value={preferences.diabeticFriendly}
          onToggle={() => handleToggle('diabeticFriendly')}
        />
        <PreferenceItem
          icon="water-drop"
          label="Low Sodium"
          value={preferences.lowSodium}
          onToggle={() => handleToggle('lowSodium')}
        />
        <PreferenceItem
          icon="local-fire-department"
          label="Keto"
          value={preferences.keto}
          onToggle={() => handleToggle('keto')}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accessibility</Text>

        <PreferenceItem
          icon="volume-up"
          label="Voice Feedback"
          description="Speak product information after scanning"
          value={preferences.voiceFeedback}
          onToggle={() => handleToggle('voiceFeedback')}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appearance</Text>

        <PreferenceItem
          icon="dark-mode"
          label="Dark Mode"
          description="Use dark theme throughout the app"
          value={isDarkMode}
          onToggle={toggleDarkMode}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Management</Text>

        <TouchableOpacity style={styles.actionButton} onPress={handleClearHistory}>
          <MaterialIcons name="history" size={24} color={COLORS.error} />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>Clear Scan History</Text>
            <Text style={styles.actionDescription}>Remove all scanned products from history</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleClearCache}>
          <MaterialIcons name="storage" size={24} color={COLORS.error} />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>Clear Product Cache</Text>
            <Text style={styles.actionDescription}>Free up storage space</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Health Scanner App</Text>
          <Text style={styles.infoText}>Version 1.0.0</Text>
          <Text style={styles.infoText}>
            Scan barcodes to instantly check product health scores and nutritional information
          </Text>
          <Text style={[styles.infoText, { marginTop: 8 }]}>
            Data provided by Open Food Facts
          </Text>
        </View>
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
};

interface PreferenceItemProps {
  icon: string;
  label: string;
  description?: string;
  value: boolean;
  onToggle: () => void;
}

const PreferenceItem: React.FC<PreferenceItemProps> = ({
  icon,
  label,
  description,
  value,
  onToggle,
}) => (
  <View style={styles.preferenceItem}>
    <MaterialIcons name={icon as any} size={24} color={COLORS.primary} />
    <View style={styles.preferenceContent}>
      <Text style={styles.preferenceLabel}>{label}</Text>
      {description && <Text style={styles.preferenceDescription}>{description}</Text>}
    </View>
    <Switch
      value={value}
      onValueChange={onToggle}
      trackColor={{ false: '#ccc', true: COLORS.primary }}
      thumbColor={value ? '#fff' : '#f4f3f4'}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  preferenceContent: {
    flex: 1,
    marginLeft: 12,
  },
  preferenceLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.text,
  },
  preferenceDescription: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  actionContent: {
    flex: 1,
    marginLeft: 12,
  },
  actionLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.text,
  },
  actionDescription: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  footer: {
    height: 32,
  },
});

export default PreferencesScreen;

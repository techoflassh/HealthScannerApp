import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserPreferences, ScanHistoryItem } from '../types';
import { getUserPreferences, saveUserPreferences, getScanHistory } from '../services/storage';

interface AppContextType {
  preferences: UserPreferences;
  updatePreferences: (newPreferences: UserPreferences) => Promise<void>;
  scanHistory: ScanHistoryItem[];
  refreshHistory: () => Promise<void>;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<UserPreferences>({
    vegan: false,
    vegetarian: false,
    glutenFree: false,
    diabeticFriendly: false,
    lowSodium: false,
    keto: false,
    voiceFeedback: false,
    darkMode: false,
    language: 'en',
  });
  
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    loadPreferences();
    loadHistory();
  }, []);

  const loadPreferences = async () => {
    const prefs = await getUserPreferences();
    setPreferences(prefs);
    setIsDarkMode(prefs.darkMode);
  };

  const loadHistory = async () => {
    const history = await getScanHistory();
    setScanHistory(history);
  };

  const updatePreferences = async (newPreferences: UserPreferences) => {
    await saveUserPreferences(newPreferences);
    setPreferences(newPreferences);
    setIsDarkMode(newPreferences.darkMode);
  };

  const refreshHistory = async () => {
    await loadHistory();
  };

  const toggleDarkMode = async () => {
    const newPreferences = { ...preferences, darkMode: !isDarkMode };
    await updatePreferences(newPreferences);
  };

  return (
    <AppContext.Provider
      value={{
        preferences,
        updatePreferences,
        scanHistory,
        refreshHistory,
        isDarkMode,
        toggleDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

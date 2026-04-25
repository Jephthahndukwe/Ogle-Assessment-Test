import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const storage = {
  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error('Error getting item from AsyncStorage:', error);
      return null;
    }
  },
  
  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error('Error setting item in AsyncStorage:', error);
    }
  },
  
  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing item from AsyncStorage:', error);
    }
  }
};

export interface OnboardingData {
  // Account info
  fullName: string;
  email: string;
  password: string;
  
  // Preferences
  city: string;
  state: string;
  isFirstTimeBuyer: string | null;
  workingWithAgent: string | null;
  financing: string | null;
  homeSearchPrefs?: {
    minPrice: number;
    maxPrice: number;
    beds: number;
    baths: number;
    selectedNeighborhoods: string[];
  };
  
  // Permissions
  locationPermission: boolean;
  notificationPermission: boolean;
  
  // Metadata
  completedAt?: string;
  currentStep?: string;
}

const STORAGE_KEY = '@onboarding_data';

const defaultData: OnboardingData = {
  fullName: '',
  email: '',
  password: '',
  city: '',
  state: '',
  isFirstTimeBuyer: null,
  workingWithAgent: null,
  financing: null,
  locationPermission: false,
  notificationPermission: false,
  currentStep: 'location'
};

export function useOnboardingData() {
  const [data, setData] = useState<OnboardingData>(defaultData);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from storage on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      console.log('loadData - Loading from storage...');
      const stored = await storage.getItem(STORAGE_KEY);
      console.log('loadData - Stored data:', stored);
      if (stored) {
        const parsedData = JSON.parse(stored);
        console.log('loadData - Parsed data:', parsedData);
        setData({ ...defaultData, ...parsedData });
      } else {
        console.log('loadData - No stored data found, using default');
      }
    } catch (error) {
      console.error('Error loading onboarding data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveData = async (newData: Partial<OnboardingData>) => {
    try {
      const updatedData = { ...data, ...newData };
      console.log('saveData - Current data:', data);
      console.log('saveData - New data to merge:', newData);
      console.log('saveData - Updated data:', updatedData);
      setData(updatedData);
      await storage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
      console.log('saveData - Data saved to storage');
    } catch (error) {
      console.error('Error saving onboarding data:', error);
    }
  };

  const updateField = async (field: keyof OnboardingData, value: any) => {
    await saveData({ [field]: value });
  };

  const updateCurrentStep = async (step: string) => {
    await saveData({ currentStep: step });
  };

  const completeOnboarding = async () => {
    try {
      await saveData({
        completedAt: new Date().toISOString(),
        currentStep: 'completed'
      });
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  };

  const resetOnboarding = async () => {
    try {
      await storage.removeItem(STORAGE_KEY);
      setData(defaultData);
    } catch (error) {
      console.error('Error resetting onboarding data:', error);
    }
  };

  const getProgress = () => {
    // Calculate progress based on current step in onboarding flow
    const stepProgress: { [key: string]: number } = {
      'firstTimeBuyer': 25,
      'homeSearchPrefs': 50,
      'workingWithAgent': 75,
      'financing': 100,
      'completed': 100
    };
    
    return stepProgress[data.currentStep || 'firstTimeBuyer'] || 0;
  };

  return {
    data,
    isLoading,
    saveData,
    updateField,
    updateCurrentStep,
    completeOnboarding,
    resetOnboarding,
    getProgress
  };
}

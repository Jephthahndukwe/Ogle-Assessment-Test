import { useOnboardingData } from '@/hooks/useOnboardingData';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export function OnboardingDebug() {
  const { data, resetOnboarding, getProgress } = useOnboardingData();

  return (
    <View className="bg-gray-100 p-4 rounded-lg m-4">
      <Text className="text-lg font-bold mb-2" style={{ fontFamily: 'Roboto-Bold' }}>
        Onboarding Data (Debug)
      </Text>
      
      <Text className="text-sm mb-2" style={{ fontFamily: 'Roboto-Regular' }}>
        Progress: {getProgress()}%
      </Text>
      
      <ScrollView className="max-h-32 mb-3">
        <Text className="text-xs" style={{ fontFamily: 'Roboto-Regular' }}>
          {JSON.stringify(data, null, 2)}
        </Text>
      </ScrollView>
      
      <TouchableOpacity
        onPress={resetOnboarding}
        className="bg-red-500 px-3 py-1 rounded"
      >
        <Text className="text-white text-sm" style={{ fontFamily: 'Roboto-Medium' }}>
          Reset Data
        </Text>
      </TouchableOpacity>
    </View>
  );
}

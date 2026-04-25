import { useOnboardingData } from '@/hooks/useOnboardingData';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface ProgressBarProps {
  showBackButton?: boolean;
  onBackPress?: () => void;
  className?: string;
}

export function ProgressBar({ showBackButton = false, onBackPress, className = "" }: ProgressBarProps) {
  const { getProgress, data } = useOnboardingData();
  const progressPercentage = getProgress();
  
  // Debug logging
  console.log('ProgressBar - Current data:', data);
  console.log('ProgressBar - Progress percentage:', progressPercentage);

  return (
    <View className={`pt-14 px-6 ${className}`}>
      {showBackButton && onBackPress && (
        <View className="mb-3">
          <TouchableOpacity
            className="w-8 h-8 justify-center"
            onPress={onBackPress}
          >
            <Text className="text-blue-500" style={{ fontSize: 24, lineHeight: 24, fontFamily: 'Roboto-Regular' }}>
              ‹
            </Text>
          </TouchableOpacity>
        </View>
      )}
      
      {/* Progress bar */}
      <View className="flex-row h-1 mb-2">
        <View 
          className="bg-blue-500 rounded-full" 
          style={{ width: `${progressPercentage}%` }} 
        />
        <View 
          className="bg-gray-200 rounded-full" 
          style={{ width: `${100 - progressPercentage}%` }} 
        />
      </View>
      
      {/* Debug: Show progress percentage */}
      {/* <Text className="text-xs text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>
        Progress: {progressPercentage}%
      </Text> */}
    </View>
  );
}

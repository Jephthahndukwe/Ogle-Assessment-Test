import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

interface CustomModalProps {
  visible: boolean;
  title: string;
  message: string;
  primaryButtonText: string;
  secondaryButtonText?: string;
  onPrimaryPress: () => void;
  onSecondaryPress?: () => void;
  onClose?: () => void;
}

export function CustomModal({
  visible,
  title,
  message,
  primaryButtonText,
  secondaryButtonText,
  onPrimaryPress,
  onSecondaryPress,
  onClose,
}: CustomModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50 justify-center items-center px-6">
        <View className="bg-white rounded-2xl p-6 w-full max-w-sm">
          {/* Title */}
          <Text className="text-xl text-slate-900 mb-3" style={{ fontFamily: 'Roboto-Bold' }}>
            {title}
          </Text>
          
          {/* Message */}
          <Text className="text-base text-gray-600 mb-6 leading-6" style={{ fontFamily: 'Roboto-Regular' }}>
            {message}
          </Text>
          
          {/* Buttons */}
          <View className="flex-col gap-3">
            <TouchableOpacity
              className="bg-blue-500 rounded-full py-4 items-center"
              onPress={onPrimaryPress}
              activeOpacity={0.85}
            >
              <Text className="text-white text-base font-semibold" style={{ fontFamily: 'Roboto-Bold' }}>
                {primaryButtonText}
              </Text>
            </TouchableOpacity>
            
            {secondaryButtonText && onSecondaryPress && (
              <TouchableOpacity
                className="py-4 items-center"
                onPress={onSecondaryPress}
                activeOpacity={0.85}
              >
                <Text className="text-gray-500 text-base" style={{ fontFamily: 'Roboto-Regular' }}>
                  {secondaryButtonText}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}

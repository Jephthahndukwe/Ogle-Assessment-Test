import { CustomModal } from "@/app/components/CustomModal";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function CreateAccountScreen() {
  const router = useRouter();
  const { data, saveData, updateCurrentStep, isLoading } = useOnboardingData();
  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: '',
    message: '',
    primaryButtonText: '',
    secondaryButtonText: '',
    onPrimaryPress: () => {},
    onSecondaryPress: () => {},
  });
  
  const [localFullName, setLocalFullName] = useState('');
  const [localEmail, setLocalEmail] = useState('');

  // Check if user has already completed onboarding
  useEffect(() => {
    if (!isLoading) {
      // Check if onboarding is completed
      if (data.currentStep === 'completed' && data.email && data.password) {
        showModal(
          'Account Already Exists',
          'You already have an account. Please sign in instead.',
          'Sign In',
          'Cancel',
          () => router.push("/auth/SignIn"),
          () => setShowCustomModal(false)
        );
      }
    }
  }, [isLoading, data.currentStep, data.email, data.password]);

  const showModal = (title: string, message: string, primaryButtonText: string, secondaryButtonText?: string, onPrimaryPress?: () => void, onSecondaryPress?: () => void) => {
    setModalConfig({
      title,
      message,
      primaryButtonText,
      secondaryButtonText: secondaryButtonText || '',
      onPrimaryPress: onPrimaryPress || (() => setShowCustomModal(false)),
      onSecondaryPress: onSecondaryPress || (() => setShowCustomModal(false)),
    });
    setShowCustomModal(true);
  };

  const validateForm = async () => {
    if (!localFullName.trim()) {
      showModal('Missing Information', 'Please enter your full name.', 'OK');
      return false;
    }
    
    if (!localEmail.trim()) {
      showModal('Missing Information', 'Please enter your email address.', 'OK');
      return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(localEmail.trim())) {
      showModal('Invalid Email', 'Please enter a valid email address.', 'OK');
      return false;
    }
    
    // Check if email already exists in registered emails list
    try {
      const registeredEmails = await AsyncStorage.getItem('@registered_emails');
      console.log('Registered emails:', registeredEmails);
      const emails = registeredEmails ? JSON.parse(registeredEmails) : [];
      console.log('Emails array:', emails);
      
      if (emails.includes(localEmail.trim().toLowerCase())) {
        showModal(
          'Account Already Exists',
          'An account with this email already exists. Please sign in instead.',
          'Sign In',
          'Cancel',
          () => router.push("/auth/SignIn"),
          () => setShowCustomModal(false)
        );
        return false;
      }
    } catch (error) {
      console.error('Error checking registered emails:', error);
    }
    
    return true;
  };

  const handleNext = async () => {
    if (await validateForm()) {
      await saveData({ fullName: localFullName, email: localEmail, currentStep: 'password' });
      console.log('Navigating to CreatePassword with:', { name: localFullName, email: localEmail });
      router.push({ pathname: "/onboarding/CreatePassword", params: { name: localFullName, email: localEmail } });
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-24">
          <Text className="text-2xl text-slate-900 mb-16" style={{ fontFamily: 'Roboto-Black' }}>
            Create an account
          </Text>

          <View className="mb-8">
            {localFullName.length > 0 && (
              <Text className="text-xs text-gray-400 mb-1" style={{ fontFamily: 'Roboto-Regular' }}>Full name</Text>
            )}
            <TextInput
              className="text-2xl text-slate-900 pb-2 border-b border-gray-200"
              placeholder="Full name"
              placeholderTextColor="#9CA3AF"
              value={localFullName}
              onChangeText={setLocalFullName}
              onFocus={() => setNameFocused(true)}
              onBlur={() => setNameFocused(false)}
              autoCapitalize="words"
              style={{ fontFamily: 'Roboto-Regular' }}
            />
          </View>

          <View className="mb-5">
            {localEmail.length > 0 && (
              <Text className="text-xs text-gray-400 mb-1" style={{ fontFamily: 'Roboto-Regular' }}>Your email</Text>
            )}
            <TextInput
              className="text-2xl text-slate-900 pb-2 border-b border-gray-200"
              placeholder="Your email"
              placeholderTextColor="#9CA3AF"
              value={localEmail}
              onChangeText={setLocalEmail}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{ fontFamily: 'Roboto-Regular' }}
            />
          </View>

          <View className="flex-row items-center gap-1 mb-8">
            <Text className="text-gray-400 text-xs" style={{ fontFamily: 'Roboto-Regular' }}>🔒</Text>
            <Text className="text-gray-400 text-xs" style={{ fontFamily: 'Roboto-Regular' }}>
              Your information is protected by our{" "}
              <Text className="text-blue-500 text-xs" style={{ fontFamily: 'Roboto-Medium' }}>privacy policy</Text>
            </Text>
          </View>

          <View className="flex-1" />

          <TouchableOpacity
            className="items-center mb-4"
            onPress={() => router.push("/auth/SignIn")}
          >
            <Text className="text-blue-500 text-base" style={{ fontFamily: 'Roboto-Medium' }}>
              Sign in
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-blue-500 rounded-full py-5 items-center mb-10"
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <Text className="text-white text-base" style={{ fontFamily: 'Roboto-Bold' }}>Next</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <CustomModal
        visible={showCustomModal}
        title={modalConfig.title}
        message={modalConfig.message}
        primaryButtonText={modalConfig.primaryButtonText}
        secondaryButtonText={modalConfig.secondaryButtonText}
        onPrimaryPress={modalConfig.onPrimaryPress}
        onSecondaryPress={modalConfig.onSecondaryPress}
        onClose={() => setShowCustomModal(false)}
      />
    </KeyboardAvoidingView>
  );
}
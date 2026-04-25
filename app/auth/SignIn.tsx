import { CustomModal } from "@/app/components/CustomModal";
import { LoadingDots } from "@/app/components/LoadingDots";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignInScreen() {
  const router = useRouter();
  const { data, updateField } = useOnboardingData();
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: '',
    message: '',
    primaryButtonText: '',
    secondaryButtonText: '',
    onPrimaryPress: () => {},
    onSecondaryPress: () => {},
  });
  
  const [localEmail, setLocalEmail] = useState('');
  const [localPassword, setLocalPassword] = useState('');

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

  const validateForm = () => {
    if (!localEmail.trim()) {
      showModal('Missing Information', 'Please enter your email address.', 'OK');
      return false;
    }
    
    if (!localPassword.trim()) {
      showModal('Missing Information', 'Please enter your password.', 'OK');
      return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(localEmail.trim())) {
      showModal('Invalid Email', 'Please enter a valid email address.', 'OK');
      return false;
    }
    
    return true;
  };

  const handleSignIn = async () => {
    if (validateForm()) {
      setLoading(true);
      
      try {
        // Check if email is registered
        const registeredEmails = await AsyncStorage.getItem('@registered_emails');
        const emails = registeredEmails ? JSON.parse(registeredEmails) : [];
        
        console.log('Sign In - Input email:', localEmail.trim().toLowerCase());
        console.log('Sign In - Registered emails:', emails);
        
        if (!emails.includes(localEmail.trim().toLowerCase())) {
          setLoading(false);
          showModal(
            'Account Not Found',
            'No account found with this email. Please create an account first.',
            'Create Account',
            'Cancel',
            () => router.push("/onboarding/CreateAccount"),
            () => setShowCustomModal(false)
          );
          return;
        }
        
        // Check if password matches stored credentials
        const storedData = await AsyncStorage.getItem('@onboarding_data');
        console.log('Sign In - Stored data:', storedData);
        
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          console.log('Sign In - Parsed email:', parsedData.email);
          console.log('Sign In - Parsed password:', parsedData.password);
          console.log('Sign In - Input password:', localPassword);
          
          if (parsedData.email === localEmail.trim().toLowerCase() && parsedData.password === localPassword) {
            setLoading(false);
            // Password matches, log user in
            router.push("/(tabs)/Mapsearch");
            return;
          }
        }
        
        // Password doesn't match
        setLoading(false);
        console.log('Sign In - Password mismatch');
        showModal(
          'Invalid Credentials',
          'The email or password you entered is incorrect.',
          'Try Again'
        );
      } catch (error) {
        console.error('Error during sign in:', error);
        setLoading(false);
        showModal(
          'Error',
          'An error occurred during sign in. Please try again.',
          'OK'
        );
      }
    }
  };

  const handleSignUp = () => {
    router.push("/onboarding/Slides");
  };

  // Temporary function to clear AsyncStorage for testing
  const clearStorage = async () => {
    try {
      await AsyncStorage.removeItem('@registered_emails');
      await AsyncStorage.removeItem('@onboarding_data');
      console.log('Storage cleared successfully');
      alert('Storage cleared! You can now test with a fresh account.');
    } catch (error) {
      console.error('Error clearing storage:', error);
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
            Sign in
          </Text>

          {/* Email Field */}
          <View className="mb-8">
            {localEmail.length > 0 && (
              <Text className="text-xs text-gray-400 mb-1" style={{ fontFamily: 'Roboto-Regular' }}>Email</Text>
            )}
            <TextInput
              className="text-2xl text-slate-900 pb-2 border-b border-gray-200"
              placeholder="Email"
              placeholderTextColor="#9CA3AF"
              value={localEmail}
              onChangeText={setLocalEmail}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              autoCapitalize="none"
              keyboardType="email-address"
              style={{ fontFamily: 'Roboto-Regular' }}
            />
          </View>

          {/* Password Field */}
          <View className="mb-8">
            {localPassword.length > 0 && (
              <Text className="text-xs text-gray-400 mb-1" style={{ fontFamily: 'Roboto-Regular' }}>Password</Text>
            )}
            <TextInput
              className="text-2xl text-slate-900 pb-2 border-b border-gray-200"
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              value={localPassword}
              onChangeText={setLocalPassword}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              secureTextEntry
              style={{ fontFamily: 'Roboto-Regular' }}
            />
          </View>

          {/* Forgot Password Link */}
          <TouchableOpacity className="mb-4">
            <Text className="text-blue-500 text-sm" style={{ fontFamily: 'Roboto-Regular' }}>
              Forgot password?
            </Text>
          </TouchableOpacity>

          {/* Clear Storage Button (for testing) */}
          <TouchableOpacity className="mb-8" onPress={clearStorage}>
            <Text className="text-red-400 text-xs" style={{ fontFamily: 'Roboto-Regular' }}>
              Clear storage (for testing)
            </Text>
          </TouchableOpacity>

          <View className="flex-1" />

          {/* Sign In Button */}
          <TouchableOpacity
            className="bg-blue-500 rounded-full py-5 items-center mb-6"
            onPress={handleSignIn}
            activeOpacity={0.85}
          >
            {loading ? <LoadingDots /> : (
              <Text className="text-white text-base" style={{ fontFamily: 'Roboto-Bold' }}>Sign in</Text>
            )}
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View className="flex-row justify-center mb-10">
            <Text className="text-gray-500 text-sm mr-1" style={{ fontFamily: 'Roboto-Regular' }}>
              Don't have an account?
            </Text>
            <TouchableOpacity onPress={handleSignUp}>
              <Text className="text-blue-500 text-sm font-semibold" style={{ fontFamily: 'Roboto-Bold' }}>
                Sign up
              </Text>
            </TouchableOpacity>
          </View>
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

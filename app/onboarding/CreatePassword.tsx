import { CustomModal } from "@/app/components/CustomModal";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import { AntDesign, Entypo } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function CreatePasswordScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { data, saveData, updateCurrentStep } = useOnboardingData();
  
  const name = typeof params?.name === 'string' ? params.name : (Array.isArray(params?.name) ? params.name[0] : data.fullName) || "Mobbin";
  const email = typeof params?.email === 'string' ? params.email : (Array.isArray(params?.email) ? params.email[0] : data.email) || "mobbin.cms3@gmail.com";
  const firstName = name.split(" ")[0];

  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showAccountError, setShowAccountError] = useState(false);

  const validatePassword = (pwd: string) => {
    if (!pwd.trim()) {
      return "Please enter a password.";
    }
    
    if (pwd.length < 6) {
      return "Password must be at least 6 characters long.";
    }
    
    if (!/(?=.*[a-z])/.test(pwd)) {
      return "Password must contain at least one lowercase letter.";
    }
    
    if (!/(?=.*[A-Z])/.test(pwd)) {
      return "Password must contain at least one uppercase letter.";
    }
    
    if (!/(?=.*\d)/.test(pwd)) {
      return "Password must contain at least one number.";
    }
    
    return null;
  };

  const handleNext = async () => {
    const error = validatePassword(password);
    
    if (error) {
      setErrorMessage(error);
      setShowError(true);
      return;
    }
    
    // Save email to registered emails list (everything saved at once)
    try {
      const registeredEmails = await AsyncStorage.getItem('@registered_emails');
      const emails = registeredEmails ? JSON.parse(registeredEmails) : [];
      
      // Check if email already exists
      if (emails.includes(email.toLowerCase())) {
        setShowAccountError(true);
        return;
      }
      
      // Add email to registry
      emails.push(email.toLowerCase());
      await AsyncStorage.setItem('@registered_emails', JSON.stringify(emails));
      console.log('Saved email to registered emails list:', email.toLowerCase());
    } catch (error) {
      console.error('Error saving registered email:', error);
    }
    
    // Password is valid and email registered, save all data at once
    console.log('CreatePassword - Saving all data to global state:', { name, email, password });
    await saveData({ fullName: name, email, password, currentStep: 'firstTimeBuyer' });
    
    // Verify data was saved
    const verifyData = await AsyncStorage.getItem('@onboarding_data');
    console.log('CreatePassword - Verification - Stored data after save:', verifyData);
    
    console.log('CreatePassword - Data saved, navigating to Firsttimebuyer');
    router.push("/onboarding/Firsttimebuyer");
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="px-6 pt-14 pb-2">
        <TouchableOpacity onPress={() => router.back()} className="w-8 h-8 justify-center">
          <AntDesign name="left" size={24} color="#1E40AF" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 px-6 pt-4">
        <Text className="text-2xl text-slate-900 leading-tight mb-1" style={{ fontFamily: 'Roboto-Black' }}>
          Hi {firstName}. 👋
        </Text>
        <Text className="text-2xl text-slate-900 leading-tight mb-5" style={{ fontFamily: 'Roboto-Black' }}>
          Let's create a password.
        </Text>

        <TouchableOpacity className="flex-row items-center mb-8">
          <Text className="text-gray-500 text-sm" style={{ fontFamily: 'Roboto-Regular' }}>{email}</Text>
          <Entypo name="chevron-down" size={16} color="black" />
        </TouchableOpacity>

        <View className="mb-3">
          <Text className="text-xs text-gray-400 mb-1" style={{ fontFamily: 'Roboto-Regular' }}>Create a password</Text>
          <View className="flex-row items-center border-b border-gray-200 pb-2">
            <TextInput
              className="flex-1 text-2xl text-slate-900"
              placeholder="Create a password"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoFocus
              style={{ fontFamily: 'Roboto-Regular' }}
            />
          </View>
        </View>

        {/* Password requirements */}
        <View className="mb-6">
          <Text className="text-xs text-gray-500 mb-2" style={{ fontFamily: 'Roboto-Regular' }}>Password must contain:</Text>
          <View className="space-y-1">
            <Text className="text-xs text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>
              {password.length >= 6 ? "✅" : "⭕"} At least 6 characters
            </Text>
            <Text className="text-xs text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>
              {/(?=.*[a-z])/.test(password) ? "✅" : "⭕"} One lowercase letter
            </Text>
            <Text className="text-xs text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>
              {/(?=.*[A-Z])/.test(password) ? "✅" : "⭕"} One uppercase letter
            </Text>
            <Text className="text-xs text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>
              {/(?=.*\d)/.test(password) ? "✅" : "⭕"} One number
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-1 mb-8">
          <Text className="text-gray-400 text-xs">🔒</Text>
          <Text className="text-gray-400 text-xs" style={{ fontFamily: 'Roboto-Regular' }}>
            Your information is protected by our{" "}
            <Text className="text-blue-500 text-xs" style={{ fontFamily: 'Roboto-Medium' }}>privacy policy</Text>
          </Text>
        </View>

        <View className="flex-1" />

        <TouchableOpacity
          className="bg-blue-500 rounded-full py-5 items-center mb-10"
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text className="text-white text-base" style={{ fontFamily: 'Roboto-Bold' }}>Next</Text>
        </TouchableOpacity>
      </View>

      <CustomModal
        visible={showError}
        title="Password Requirements"
        message={errorMessage}
        primaryButtonText="Try Again"
        onPrimaryPress={() => setShowError(false)}
        onClose={() => setShowError(false)}
      />
      
      <CustomModal
        visible={showAccountError}
        title="Account Already Exists"
        message="An account with this email already exists. Please sign in instead."
        primaryButtonText="Sign In"
        onPrimaryPress={() => router.push("/auth/SignIn")}
        onClose={() => setShowAccountError(false)}
      />
    </KeyboardAvoidingView>
  );
}
import { useOnboardingData } from "@/hooks/useOnboardingData";
import * as Location from 'expo-location';
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export default function LocationPermissionScreen() {
  const { updateField, updateCurrentStep } = useOnboardingData();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const requestLocationPermission = async () => {
    setIsLoading(true);
    
    try {
      // Check if location services are enabled
      let { status } = await Location.getForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        // Request permission
        const { status: newStatus } = await Location.requestForegroundPermissionsAsync();
        status = newStatus;
      }

      if (status === 'granted') {
        // Get current location to verify it works
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        
        console.log('Location granted:', location);
        updateField('locationPermission', true);
        console.log('User location:', {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
        updateCurrentStep('city');
        router.push("/onboarding/Cityselection");
      } else if (status === 'denied') {
        // Permission denied
        Alert.alert(
          "Location Permission Required",
          "We need location access to show you homes near you. You can enable this in your device settings.",
          [
            {
              text: "Cancel",
              style: "cancel",
              onPress: () => {
                updateField('locationPermission', false);
                updateCurrentStep('city');
                router.push("/onboarding/Cityselection");
              }
            },
            {
              text: "Open Settings",
              onPress: () => Linking.openSettings()
            }
          ]
        );
      } else {
        // Permission not determined or other status
        updateField('locationPermission', false);
        updateCurrentStep('city');
        router.push("/onboarding/Cityselection");
      }
    } catch (error) {
      console.error('Location permission error:', error);
      Alert.alert(
        "Location Error",
        "Unable to access location services. You can continue without location access.",
        [
          {
            text: "Continue Without Location",
            onPress: () => {
              updateField('locationPermission', false);
              updateCurrentStep('city');
              router.push("/onboarding/Cityselection");
            }
          }
        ]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinue = () => {
    requestLocationPermission();
  };

  return (
    <StyledView className="flex-1 bg-white px-6 pt-[90px]">
      <StyledView className="mb-8 self-start">
        <StyledView className="items-center w-20">
          <StyledView className="w-[60px] h-[60px] bg-dark-navy rounded-[30px] justify-center items-center">
            <StyledView className="items-center">
              <StyledView 
                className=""
                style={{
                  width: 0,
                  height: 0,
                  borderLeftWidth: 11,
                  borderRightWidth: 11,
                  borderBottomWidth: 10,
                  borderLeftColor: "transparent",
                  borderRightColor: "transparent",
                  borderBottomColor: "#FFFFFF",
                }}
              />
              <StyledView className="w-4 h-3 bg-white" />
            </StyledView>
          </StyledView>
          <StyledView 
            className="w-4 h-4 bg-dark-navy"
            style={{
              transform: [{ rotate: "45deg" }],
              marginTop: -11,
              borderRadius: 2,
            }}
          />
        </StyledView>
        <StyledView className="flex-row gap-1 mt-1">
          <StyledView className="w-5 h-[3px] bg-gray-300 rounded-sm" />
          <StyledView className="w-5 h-[3px] bg-gray-300 rounded-sm" />
          <StyledView className="w-5 h-[3px] bg-gray-300 rounded-sm" />
        </StyledView>
      </StyledView>

      <StyledText className="text-[26px] text-dark-navy mb-3" style={{ fontFamily: 'Roboto-Black' }}>
        Find and unlock homes
      </StyledText>
      <StyledText className="text-base text-gray-500 leading-6" style={{ fontFamily: 'Roboto-Regular' }}>
        Share your location to discover and unlock homes to tour wherever you
        are.
      </StyledText>

      <StyledView className="flex-1" />

      <StyledTouchableOpacity
        className="bg-primary rounded-[32px] py-[18px] items-center"
        onPress={handleContinue}
        disabled={isLoading}
      >
        <StyledText className="text-white text-[17px]" style={{ fontFamily: 'Roboto-Bold' }}>
          {isLoading ? 'Requesting...' : 'Continue'}
        </StyledText>
      </StyledTouchableOpacity>
      <StyledView className="h-10" />
    </StyledView>
  );
}
import { useOnboardingData } from "@/hooks/useOnboardingData";
import { Entypo } from "@expo/vector-icons";
import { router } from "expo-router";
import { styled } from "nativewind";
import React from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledScrollView = styled(ScrollView);

const cities = [
  { name: "Atlanta", state: "Georgia" },
  { name: "Austin", state: "Texas" },
  { name: "Charlotte", state: "North Carolina" },
  { name: "Dallas-Fort Worth", state: "Texas" },
  { name: "Denver", state: "Colorado" },
  { name: "Houston", state: "Texas" },
  { name: "Jacksonville", state: "Florida" },
  { name: "Las Vegas", state: "Nevada" },
  { name: "Los Angeles", state: "California" },
  { name: "Miami", state: "Florida" },
  { name: "Minneapolis", state: "Minnesota" },
  { name: "Nashville", state: "Tennessee" },
  { name: "Orlando", state: "Florida" },
  { name: "Phoenix", state: "Arizona" },
  { name: "Portland", state: "Oregon" },
  { name: "Raleigh", state: "North Carolina" },
  { name: "Riverside", state: "California" },
  { name: "Sacramento", state: "California" },
  { name: "San Antonio", state: "Texas" },
  { name: "Tampa", state: "Florida" },
  { name: "Tucson", state: "Arizona" },
];

export default function CitySelectionScreen() {
  const { updateField, updateCurrentStep } = useOnboardingData();

  const handleSelectCity = (city: { name: string; state: string }) => {
    updateField('city', city.name);
    updateField('state', city.state);
    updateCurrentStep('notification');
    router.push(`/onboarding/Notificationpermission`);
    console.log("Selected city:", city.name);
  };

  return (
    <StyledView className="flex-1 bg-white">
      <StyledScrollView showsVerticalScrollIndicator={false}>
        <StyledView className="h-10" />
        {cities.map((city, index) => (
          <StyledView key={city.name}>
            <StyledTouchableOpacity
              className="px-6 py-[18px]"
              onPress={() => handleSelectCity(city)}
              activeOpacity={0.6}
            >
              <StyledText className="text-[22px] text-dark-navy mb-0.5" style={{ fontFamily: 'Roboto-Black' }}>{city.name}</StyledText>
              <StyledText className="text-sm text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>{city.state}</StyledText>
            </StyledTouchableOpacity>
            {index < cities.length - 1 && <StyledView className="h-[1px] bg-gray-200 mx-6" />}
          </StyledView>
        ))}

        <StyledView className="h-[1px] bg-gray-200 mx-6" />
        <StyledView className="px-6 py-6">
          <StyledText className="text-lg text-dark-navy mb-2" style={{ fontFamily: 'Roboto-Bold' }}>Don't see your city?</StyledText>
          <StyledText className="text-[15px] text-gray-600 leading-[22px] mb-3" style={{ fontFamily: 'Roboto-Regular' }}>
            We're always expanding into new markets, sign up to get notified!
          </StyledText>
          <StyledTouchableOpacity className="flex-row items-center">
            <StyledText className="text-primary text-base" style={{ fontFamily: 'Roboto-Medium' }}>Get notified </StyledText>
            <Entypo name="chevron-thin-right" size={12} color="#4080F0" />
          </StyledTouchableOpacity>
        </StyledView>

        <StyledView className="bg-blue-50 m-4 rounded-2xl p-6">
          <StyledText className="text-[30px] mb-3">📋</StyledText>
          <StyledText className="text-xl text-dark-navy mb-4" style={{ fontFamily: 'Roboto-Black' }}>Looking to sell your home?</StyledText>
          <StyledView className="mb-6">
            {[
              "Sell today with an instant, all-cash offer",
              "List with us to maximize your home value",
              "Get your next home before you sell",
            ].map((point) => (
              <StyledView key={point} className="flex-row items-start mb-2.5">
                <Entypo name="check" size={20} color="#4080F0" />
                <StyledText className="text-[15px] text-gray-700 flex-1" style={{ fontFamily: 'Roboto-Regular' }}>{point}</StyledText>
              </StyledView>
            ))}
          </StyledView>
          <StyledTouchableOpacity className="bg-primary rounded-[32px] py-[18px] items-center">
            <StyledText className="text-white text-[17px]" style={{ fontFamily: 'Roboto-Bold' }}>Get an instant offer</StyledText>
          </StyledTouchableOpacity>
        </StyledView>
        <StyledView className="h-10" />
      </StyledScrollView>
    </StyledView>
  );
}
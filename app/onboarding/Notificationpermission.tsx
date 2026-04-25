import { useOnboardingData } from "@/hooks/useOnboardingData";
import { Entypo, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import React, { useState } from "react";
import {
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledModal = styled(Modal);

export default function NotificationPermissionScreen() {
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();
  const { updateField, updateCurrentStep } = useOnboardingData();

  const handleContinue = () => {
    setShowModal(true);
  };

  const handleTurnOn = () => {
    updateField('notificationPermission', true);
    updateCurrentStep('account');
    setShowModal(false);
    router.push("/onboarding/CreateAccount");
  };

  const handleNotNow = () => {
    updateField('notificationPermission', false);
    updateCurrentStep('account');
    setShowModal(false);
    router.push("/onboarding/CreateAccount");
  };

  return (
    <StyledView className="flex-1 bg-white px-6 pt-[60px]">
      {/* Icon */}
      <StyledView className="mb-8 self-start relative w-20 h-20">
        <StyledView className="w-[72px] h-[72px] bg-blue-50 rounded-[36px] justify-center items-center p-5">
          <StyledView className="w-full">
            <StyledView className="h-[5px] bg-gray-400 rounded-sm mb-1.5 w-full" />
            <StyledView className="h-[5px] bg-gray-400 rounded-sm w-[60%]" />
          </StyledView>
        </StyledView>

        <StyledView className="absolute -top-2 left-0 w-[30px] h-[30px] justify-center items-center">
          <Entypo name="message" size={33} color="black" />
          <StyledView className="absolute top-2.5 left-2">
             <StyledView className="items-center">
              <StyledView 
                className=""
                style={{
                  width: 0,
                  height: 0,
                  borderLeftWidth: 8,
                  borderRightWidth: 8,
                  borderBottomWidth: 7,
                  borderLeftColor: "transparent",
                  borderRightColor: "transparent",
                  borderBottomColor: "#FFFFFF",
                }}
              />
              <StyledView className="w-2 h-1 bg-white" />
            </StyledView>
            {/* <MaterialCommunityIcons name="home-outline" size={17} color="white" /> */}
          </StyledView>
        </StyledView>
      </StyledView>

      <StyledText className="text-[26px] text-dark-navy leading-[34px] mb-3" style={{ fontFamily: 'Roboto-Black' }}>
        Never miss a new home or message
      </StyledText>
      <StyledText className="text-base text-gray-500 leading-6" style={{ fontFamily: 'Roboto-Regular' }}>
        Turn on notifications to quickly see new listings and updates from our
        team.
      </StyledText>

      <StyledView className="flex-1" />

      <StyledTouchableOpacity className="bg-primary rounded-[32px] py-[18px] items-center" onPress={handleContinue}>
        <StyledText className="text-white text-[17px]" style={{ fontFamily: 'Roboto-Bold' }}>Continue</StyledText>
      </StyledTouchableOpacity>
      <StyledView className="h-10" />

      <StyledModal visible={showModal} transparent animationType="fade">
        <StyledView className="flex-1 bg-black/40 justify-center items-center px-[30px]">
          <StyledView className="bg-gray-100 rounded-2xl overflow-hidden w-full py-[10px]">
            <StyledText className="text-[17px] text-center text-black mb-1" style={{ fontFamily: 'Roboto-Bold' }}>
              Opendoor wants to send you notifications
            </StyledText>
            <StyledText className="text-[13px] text-gray-800 text-center px-5 pb-5" style={{ fontFamily: 'Roboto-Regular' }}>
              Keep up with new home listings, messages, and more.
            </StyledText>
            <StyledView className="h-[1px] bg-gray-300" />
            <StyledView className="flex-row">
              <StyledTouchableOpacity
                className="flex-1 py-[14px] items-center"
                onPress={handleNotNow}
              >
                <StyledText className="text-[17px] text-blue-500" style={{ fontFamily: 'Roboto-Medium' }}>Not now</StyledText>
              </StyledTouchableOpacity>
              <StyledView className="w-[1px] bg-gray-300" />
              <StyledTouchableOpacity
                className="flex-1 py-[14px] items-center"
                onPress={handleTurnOn}
              >
                <StyledText className="text-[17px] text-blue-500 font-semibold" style={{ fontFamily: 'Roboto-Medium' }}>Turn on</StyledText>
              </StyledTouchableOpacity>
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledModal>
    </StyledView>
  );
}
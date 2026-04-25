import { LoadingDots } from "@/app/components/LoadingDots";
import { ProgressBar } from "@/app/components/ProgressBar";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Text,
  TouchableOpacity,
  View
} from "react-native";

const options = [
  {
    id: "no_agent",
    label: "I don't have an agent yet",
    detail:
      "No problem. With Opendoor, you don't need to find an agent. We'll connect you with a local, pressure-free agent to help you buy a home and save you thousands.",
  },
  {
    id: "not_sure",
    label: "I'm not sure",
    detail:
      "That's okay! Our team can help you figure out the best path forward.",
  },
  {
    id: "committed",
    label: "I've committed to an agent",
    detail:
      "No worries — you can still use Opendoor to make stronger offers and streamline your purchase.",
  },
];

export default function WorkingWithAgentScreen() {
  const router = useRouter();
  const { data, updateField, updateCurrentStep, getProgress } = useOnboardingData();
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Load saved selection on mount
  useEffect(() => {
    if (data.workingWithAgent) {
      setSelected(data.workingWithAgent);
    }
  }, [data.workingWithAgent]);

  const handleSelect = (id: string) => {
    setSelected(id);
    updateField('workingWithAgent', id);
  };

  const handleNext = () => {
    if (!selected) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      updateCurrentStep('financing');
      router.push("/onboarding/Financing");
    }, 1200);
  };

  // Calculate progress
  const progressPercentage = getProgress();

  return (
    <View className="flex-1 bg-white">
      <ProgressBar 
        showBackButton={true} 
        onBackPress={() => router.back()}
        className="mb-8"
      />

      <View className="flex-1 px-6 mt-8">
        <Text className="text-2xl text-slate-900 leading-tight mb-3" style={{ fontFamily: 'Roboto-Black' }}>
          Are you working with an{"\n"}agent to buy a home?
        </Text>
        <Text className="text-base text-gray-500 leading-6 mb-8" style={{ fontFamily: 'Roboto-Regular' }}>
          Our team of home buying experts can replace the traditional agent experience.
        </Text>

        <View className="gap-3">
          {options.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                onPress={() => handleSelect(opt.id)}
                activeOpacity={0.8}
                className={`rounded-2xl border p-5 ${
                  isSelected
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <View className="flex-row items-center justify-between">
                  <Text className="text-base text-slate-900 flex-1 pr-3" style={{ fontFamily: 'Roboto-Bold' }}>
                    {opt.label}
                  </Text>
                  <View
                    className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                      isSelected ? "border-blue-500 bg-blue-500" : "border-gray-300"
                    }`}
                  >
                    {isSelected && (
                      <View className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </View>
                </View>
                {isSelected && (
                  <Text className="text-sm text-gray-500 mt-3 leading-5" style={{ fontFamily: 'Roboto-Regular' }}>
                    {opt.detail}
                  </Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View className="px-6 pb-10 pt-4">
        <TouchableOpacity className="items-center mb-4">
          <Text className="text-blue-500 text-base" style={{ fontFamily: 'Roboto-Medium' }}>
            I am a licensed agent
          </Text>
        </TouchableOpacity>

        {selected && (
          <TouchableOpacity
            className="bg-blue-500 rounded-full py-5 items-center"
            onPress={handleNext}
            activeOpacity={0.85}
          >
            {loading ? <LoadingDots /> : (
              <Text className="text-white text-base" style={{ fontFamily: 'Roboto-Bold' }}>Next</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
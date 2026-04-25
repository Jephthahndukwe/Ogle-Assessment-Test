import { LoadingDots } from "@/app/components/LoadingDots";
import { ProgressBar } from "@/app/components/ProgressBar";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function FirstTimeBuyerScreen() {
  const router = useRouter();
  const { data, updateField, updateCurrentStep, getProgress } = useOnboardingData();
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Load saved selection on mount
  useEffect(() => {
    if (data.isFirstTimeBuyer) {
      setSelected(data.isFirstTimeBuyer);
    }
  }, [data.isFirstTimeBuyer]);

  const handleSelect = (value: string) => {
    setSelected(value);
    updateField('isFirstTimeBuyer', value);
  };

  const handleNext = () => {
    if (!selected) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      updateCurrentStep('homeSearchPrefs');
      router.push("/onboarding/HomeSearchPrefs");
    }, 1200);
  };

  return (
    <View className="flex-1 bg-white">
      <ProgressBar />

      <View className="flex-1 px-6 pt-8">
        <Text className="text-2xl text-slate-900 leading-tight mb-8" style={{ fontFamily: 'Roboto-Black' }}>
          Is this your first time{"\n"}buying a home?
        </Text>

        <TouchableOpacity
          onPress={() => handleSelect("first")}
          activeOpacity={0.8}
          className={`rounded-2xl border p-5 mb-4 ${
            selected === "first"
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 bg-white"
          }`}
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-base text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
              Yes, I'm buying my first home
            </Text>
            <View
              className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                selected === "first"
                  ? "border-blue-500 bg-blue-500"
                  : "border-gray-300"
              }`}
            >
              {selected === "first" && (
                <View className="w-2.5 h-2.5 rounded-full bg-white" />
              )}
            </View>
          </View>
          {selected === "first" && (
            <Text className="text-sm text-gray-500 mt-2 leading-5" style={{ fontFamily: 'Roboto-Regular' }}>
              Exciting! With Opendoor, you'll have a team of experts to help you
              every step of the way.
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleSelect("repeat")}
          activeOpacity={0.8}
          className={`rounded-2xl border p-5 ${
            selected === "repeat"
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 bg-white"
          }`}
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-base text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
              No, I've bought a home before
            </Text>
            <View
              className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                selected === "repeat"
                  ? "border-blue-500 bg-blue-500"
                  : "border-gray-300"
              }`}
            >
              {selected === "repeat" && (
                <View className="w-2.5 h-2.5 rounded-full bg-white" />
              )}
            </View>
          </View>
          {selected === "repeat" && (
            <Text className="text-sm text-gray-500 mt-2 leading-5" style={{ fontFamily: 'Roboto-Regular' }}>
              Welcome back! We'll make sure your next purchase is as smooth as
              possible.
            </Text>
          )}
        </TouchableOpacity>

        <View className="flex-1" />

        {selected && (
          <TouchableOpacity
            className="bg-blue-500 rounded-full py-5 items-center mb-10"
            onPress={handleNext}
            activeOpacity={0.85}
          >
            {loading ? <LoadingDots /> : (
              <Text className="text-white text-base" style={{ fontFamily: 'Roboto-Bold' }}>Next</Text>
            )}
          </TouchableOpacity>
        )}
        {!selected && <View className="mb-10 h-14" />}
      </View>
    </View>
  );
}
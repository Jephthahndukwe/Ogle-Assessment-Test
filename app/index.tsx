import { router } from "expo-router";
import { styled } from "nativewind";
import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, Text, View } from "react-native";

const StyledView = styled(View);
const StyledText = styled(Text);

const { width, height } = Dimensions.get("window");

export default function SplashScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const underlineAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Underline animation
    Animated.timing(underlineAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      useNativeDriver: false,
    }).start();

    // Subtle rotation animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: -1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Navigation timer
    const timer = setTimeout(() => {
      router.replace("/onboarding/Slides");
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-3deg', '3deg'],
  });

  return (
    <StyledView className="flex-1 bg-blue-500 justify-center items-center">
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },
            { rotate },
          ],
        }}
        className="items-center"
      >
        <StyledText className="text-[80px] font-light text-white font-serif tracking-[-2px]" style={{ fontFamily: 'Roboto-Light' }}>
          O
        </StyledText>
        <Animated.View
          style={{
            transform: [{ scaleX: underlineAnim }],
            opacity: underlineAnim,
          }}
          className="w-[50px] h-[6px] bg-white rounded-[3px] -mt-2"
        />
      </Animated.View>
      
      {/* Floating particles */}
      <Animated.View
        style={{
          position: 'absolute',
          opacity: fadeAnim,
        }}
        className="w-full h-full"
      >
        {[...Array(6)].map((_, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              width: 4,
              height: 4,
              backgroundColor: 'rgba(255, 255, 255, 0.3)',
              borderRadius: 2,
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
              transform: [
                {
                  translateY: new Animated.Value(0).interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -20],
                  }),
                },
              ],
            }}
          />
        ))}
      </Animated.View>
    </StyledView>
  );
}
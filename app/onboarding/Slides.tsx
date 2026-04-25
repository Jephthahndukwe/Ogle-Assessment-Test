import avatar from "@/assets/images/avatar.jpg";
import { Entypo } from "@expo/vector-icons";
import { router } from "expo-router";
import { styled } from "nativewind";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const { width } = Dimensions.get("window");

const OpendoorLogo = ({ size = 32, dark = false }) => (
  <StyledView className="items-center">
    <StyledText
      className={`font-light font-serif tracking-[-1px] ${dark ? "text-white" : "text-primary"
        }`}
      style={{ fontSize: size, fontFamily: 'Roboto-Regular' }}
    >
      O
    </StyledText>
    <StyledView
      className={`rounded-sm ${dark ? "bg-white" : "bg-primary"
        }`}
      style={{
        width: size * 0.55,
        height: size * 0.08,
        marginTop: -size * 0.1,
      }}
    />
  </StyledView>
);

// Slide 1: Get an edge over other buyers
const Slide1 = () => (
  <StyledView className="flex-1 px-6 justify-center items-center">
    <StyledView className="relative mb-5" style={{ width: 280, height: 280 }}>
      <StyledView
        className="absolute bg-blue-50 rounded-2xl p-5 justify-between"
        style={{
          width: 160,
          height: 175,
          top: '50%',
          left: '50%',
          marginTop: -87.5,
          marginLeft: -80,
        }}
      >
        <StyledView className="absolute -top-3.5 -right-3.5 w-10 h-10 rounded-full bg-primary justify-center items-center border-3 border-white">
          <StyledText className="text-white font-bold text-base" style={{ fontFamily: 'Roboto-Black' }}>O</StyledText>
        </StyledView>

        <StyledView className="items-center mb-2">
          <StyledView
            className=""
            style={{
              width: 0,
              height: 0,
              borderLeftWidth: 15,
              borderRightWidth: 15,
              borderBottomWidth: 12,
              borderLeftColor: "transparent",
              borderRightColor: "transparent",
              borderBottomColor: "#1A2340",
            }}
          />
          <StyledView className="w-[22px] h-4 bg-dark-navy" />
        </StyledView>

        <StyledView className="h-1.5 bg-blue-300 rounded-sm w-full mt-1.5" />
        <StyledView className="h-1.5 bg-blue-300 rounded-sm w-full mt-1.5" />
        <StyledView className="h-1.5 bg-blue-300 rounded-sm w-[60%] mt-1.5" />

        <StyledView className="self-end">
          <StyledText className="text-primary text-xl font-bold">$</StyledText>
        </StyledView>
      </StyledView>

      {/* Simple decorative shapes around the card */}
      <StyledView className="absolute w-[10px] h-[10px] rounded-sm bg-dark-navy rotate-45" style={{ top: 15, left: 80 }} />
      <StyledView className="absolute w-[8px] h-[8px] rounded-full bg-blue-300" style={{ top: 20, left: 110 }} />
      <StyledView className="absolute w-[12px] h-[12px] rounded-sm bg-blue-200 rotate-45" style={{ top: 18, right: 80 }} />

      <StyledView className="absolute w-[10px] h-[10px] rounded-sm bg-dark-navy rotate-45" style={{ top: 15, left: 40 }} />
      <StyledView className="absolute w-[8px] h-[8px] rounded-full bg-blue-300" style={{ top: 20, left: 150 }} />

      <StyledView className="absolute w-[8px] h-[8px] rounded-full bg-blue-300" style={{ top: 70, left: 25 }} />
      <StyledView className="absolute w-[10px] h-[10px] rounded-sm bg-dark-navy rotate-45" style={{ top: 90, right: 25 }} />

      <StyledView className="absolute w-[8px] h-[8px] rounded-full bg-blue-300" style={{ top: 15, right: 25 }} />
      <StyledView className="absolute w-[10px] h-[10px] rounded-sm bg-dark-navy rotate-45" style={{ top: 10, right: 45 }} />

      <StyledView className="absolute w-[12px] h-[12px] rounded-sm bg-blue-200 rotate-45" style={{ top: 130, left: 45 }} />
      <StyledView className="absolute w-[8px] h-[8px] rounded-full bg-blue-300" style={{ top: 135, right: 45 }} />
    </StyledView>

    <StyledText className="text-[30px] text-dark-navy leading-[34px] mb-4 text-center" style={{ fontFamily: 'Roboto-Bold' }}>
      Get an edge over other buyers
    </StyledText>
    <StyledText className="text-base text-text-secondary text-center leading-6 px-2.5 mb-[30px]" style={{ fontFamily: 'Roboto-Regular' }}>
      Use Opendoor to make an offer, and we'll back it with our cash to make it
      stand out to sellers
    </StyledText>
  </StyledView>
);

// Slide 2: Save thousands
const Slide2 = () => (
  <StyledView className="flex-1 px-6 items-center justify-center">

    <Entypo
      name="message"
      size={180}
      color="#E6EEF8"
      style={{
        position: "absolute",
        right: 10,
        top: 150,
        opacity: 0.6,
      }} />

    <StyledView className="w-full items-center">
      <StyledView className="w-full items-start mb-10">
        <StyledView
          className="bg-white rounded-3xl px-5 py-4"
          style={{
            width: "88%",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.06,
            shadowRadius: 16,
            elevation: 6,
          }}
        >
          <StyledView className="flex-row items-center mb-2">
            <StyledView className="w-9 h-9 rounded-full justify-center items-center mr-2">
              <Image source={avatar} className="w-9 h-9 rounded-full" />
            </StyledView>

            <StyledText className="text-[14px] text-dark-navy font-semibold" style={{ fontFamily: 'Roboto-Bold' }}>
              Mark{" "}
              <StyledText className="text-gray-400 font-medium">
                • Home Advisor
              </StyledText>
            </StyledText>
          </StyledView>

          <StyledText className="text-[15px] text-dark-navy mb-3" style={{ fontFamily: 'Roboto-Regular' }}>
            When would you like to tour?
          </StyledText>

          <StyledView className="flex-row gap-2">
            <StyledView className="border-2 border-primary rounded-full px-4 py-2 flex-row items-center">
              <StyledText className="text-red-500 mr-1">⚡</StyledText>
              <StyledText className="text-[13px] font-semibold text-dark-navy" style={{ fontFamily: 'Roboto-Bold' }}>
                Now
              </StyledText>
            </StyledView>

            <StyledView className="border border-gray-300 rounded-full px-4 py-2">
              <StyledText className="text-[13px] text-dark-navy" style={{ fontFamily: 'Roboto-Bold' }}>
                10:30 am
              </StyledText>
            </StyledView>

            <StyledView className="border border-gray-300 rounded-full px-4 py-2">
              <StyledText className="text-[13px] text-dark-navy" style={{ fontFamily: 'Roboto-Bold' }}>
                11:00 am
              </StyledText>
            </StyledView>
          </StyledView>
        </StyledView>

        <StyledView
          className="bg-white w-4 h-4 rotate-45 ml-8 -mt-2"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.05,
            shadowRadius: 6,
            elevation: 3,
          }}
        />
      </StyledView>

      <StyledView className="items-center mt-10">
        <StyledText className="text-[30px] text-dark-navy text-center leading-[36px] mb-3" style={{ fontFamily: 'Roboto-Bold' }}>
          From tours to offer,
          {"\n"}help is only a tap away
        </StyledText>

        <StyledText className="text-[15px] text-gray-500 text-center leading-6 px-3" style={{ fontFamily: 'Roboto-Regular' }}>
          Get as much help as you need from your local buying team 7 days a week.
        </StyledText>
      </StyledView>

      <StyledView className="w-full mt-12">
        <StyledTouchableOpacity
          onPress={() => router.push("/onboarding/Cityselection")}
          className="bg-primary rounded-full py-5 items-center mb-4"
        >
          <StyledText className="text-white text-[17px] font-semibold" style={{ fontFamily: 'Roboto-Bold' }}>
            Get started
          </StyledText>
        </StyledTouchableOpacity>

        <StyledTouchableOpacity className="items-center">
          <StyledText className="text-primary text-[15px] font-semibold" style={{ fontFamily: 'Roboto-Medium' }}>
            I’m an agent
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>

    </StyledView>
  </StyledView>
);

// Slide 3: Tours to offer
const Slide3 = () => (
  <StyledView className="flex-1 px-6 justify-center items-center">
    <StyledView className="items-center mb-5 relative h-[150px] justify-center">
      <StyledView className="absolute top-0 left-15">
        <StyledText className="text-[20px] text-dark-navy">✦</StyledText>
      </StyledView>
      <StyledView className="flex-row items-start">
        <StyledText className="text-[28px] font-extrabold text-primary leading-none" style={{ fontFamily: 'Roboto-Black' }}>$</StyledText>
        <StyledText className="text-[130px] font-extrabold text-primary tracking-[-2px] leading-none" style={{ fontFamily: 'Roboto-Black' }}>10k</StyledText>
      </StyledView>
      <StyledView className="absolute bottom-2.5 right-5">
        <StyledText className="text-[30px] mb-3" style={{ fontFamily: 'Roboto-Black' }}>�</StyledText>
      </StyledView>
      <StyledView className="flex-row absolute bottom-0">
        <StyledText className="text-[14px] text-dark-navy mr-7.5">✦</StyledText>
        <StyledText className="text-[20px] text-dark-navy ml-7.5">✦</StyledText>
      </StyledView>
    </StyledView>

    <StyledText className="text-[30px] text-dark-navy text-center leading-[34px] mb-4" style={{ fontFamily: 'Roboto-Black' }}>
      Save thousands towards your closing costs
    </StyledText>
    <StyledText className="text-[15px] text-gray-700 leading-6 px-3 text-center mb-[30px]" style={{ fontFamily: 'Roboto-Regular' }}>
      With a simpler, more streamlined process, you'll save time and money.
    </StyledText>

    <StyledTouchableOpacity onPress={() => router.push("/onboarding/Locationpermission")} className="bg-primary rounded-[32px] py-[18px] w-full items-center mb-4">
      <StyledText className="text-white text-[17px]" style={{ fontFamily: 'Roboto-Bold' }}>Get started</StyledText>
    </StyledTouchableOpacity>
    <StyledTouchableOpacity className="py-2.5">
      <StyledText className="text-primary text-base" style={{ fontFamily: 'Roboto-Medium' }}>I'm an agent</StyledText>
    </StyledTouchableOpacity>
  </StyledView>
);

export default function OnboardingScreen() {
  const scrollRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { component: <Slide1 /> },
    { component: <Slide2 /> },
    { component: <Slide3 /> },
  ];

  const handleScroll = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setCurrentSlide(idx);
  };

  return (
    <StyledView className="flex-1 bg-white">
      <StyledView className="flex-row justify-between items-center px-5 pt-10 pb-2.5">
        <OpendoorLogo size={30} />
        <StyledTouchableOpacity
          className="bg-blue-50 px-5 py-2.5 rounded-[24px]"
          onPress={() => router.push("/auth/SignIn")}
        >
          <StyledText className="text-primary text-[15px]" style={{ fontFamily: 'Roboto-Bold' }}>Sign in</StyledText>
        </StyledTouchableOpacity>
      </StyledView>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        className="flex-1"
      >
        {slides.map((slide, i) => (
          <StyledView key={i} style={{ width }}>
            {slide.component}
          </StyledView>
        ))}
      </ScrollView>

      <StyledView className="flex-row justify-center items-center gap-2 pb-2">
        {slides.map((_, i) => (
          <StyledView
            key={i}
            className={`w-2 h-2 rounded-full ${i === currentSlide ? "bg-text-secondary" : "bg-gray-300"
              }`}
          />
        ))}
      </StyledView>

      <StyledView className="h-5" />
    </StyledView>
  );
}
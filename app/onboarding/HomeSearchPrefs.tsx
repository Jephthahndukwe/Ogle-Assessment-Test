import { LoadingDots } from "@/app/components/LoadingDots";
import { ProgressBar } from "@/app/components/ProgressBar";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import { Entypo } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  PanResponder,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const MAX_PRICE = 1500000;
const MIN_PRICE = 0;
const MIN_GAP = 50000;
const THUMB = 32;

const neighborhoods = [
  "Chinatown",
  "Central LA",
  "Historic Core",
  "Downtown LA",
  "Silver Lake",
  "Echo Park",
  "Koreatown",
  "Mid-City",
  "Beverly Hills",
  "West Hollywood",
  "Santa Monica",
  "Venice",
  "Marina Del Rey",
  "Culver City",
  "Hollywood",
  "North Hollywood",
  "Studio City",
  "Sherman Oaks",
  "Encino",
  "Tarzana",
  "Woodland Hills",
  "Calabasas",
  "Burbank",
  "Glendale",
  "Pasadena",
  "South Pasadena",
  "San Marino",
  "Arcadia",
  "Monterey Park",
  "Alhambra",
  "Long Beach",
  "San Pedro",
  "Wilmington",
  "Harbor City",
  "Lomita",
  "Torrance",
  "Redondo Beach",
  "Hermosa Beach",
  "Manhattan Beach",
  "El Segundo",
  "Hawthorne",
  "Gardena",
  "Carson",
  "Compton",
  "Lynwood",
  "South Gate",
  "Downey",
  "Norwalk",
  "Bellflower",
  "Lakewood",
  "Cerritos",
  "La Palma",
  "Buena Park",
  "Anaheim",
  "Fullerton",
  "Placentia",
  "Yorba Linda",
  "Brea",
  "La Habra",
  "Whittier",
  "Pico Rivera",
  "Montebello",
  "East LA",
  "Boyle Heights",
  "Lincoln Heights",
  "Highland Park",
  "Glassell Park",
  "Atwater Village",
  "Los Feliz",
  "Griffith Park",
  "Eagle Rock",
  "Mount Washington",
  "El Sereno",
];

const formatPrice = (v: number) => {
  if (v === 0) return "No min";
  if (v >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
  return `$${Math.round(v / 1000)}K`;
};

function DraggablePriceSlider({ minVal, maxVal, onMinChange, onMaxChange }: { minVal: number; maxVal: number; onMinChange: (v: number) => void; onMaxChange: (v: number) => void }) {
  const trackWidth = useRef(0);

  // Always-current refs — updated on every render
  const minRef = useRef(minVal);
  const maxRef = useRef(maxVal);
  useEffect(() => { minRef.current = minVal; }, [minVal]);
  useEffect(() => { maxRef.current = maxVal; }, [maxVal]);

  // Drag state stored in refs so pan handlers can read them
  const minDragStart = useRef({ pageX: 0, value: 0 });
  const maxDragStart = useRef({ pageX: 0, value: 0 });

  const pxToPrice = (deltaX: number) => {
    if (!trackWidth.current) return 0;
    return Math.round((deltaX / trackWidth.current) * MAX_PRICE);
  };

  const minPan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        minDragStart.current = {
          pageX: evt.nativeEvent.pageX,
          value: minRef.current,
        };
      },
      onPanResponderMove: (evt) => {
        const deltaX = evt.nativeEvent.pageX - minDragStart.current.pageX;
        const deltaPrice = pxToPrice(deltaX);
        const newVal = minDragStart.current.value + deltaPrice;
        const clamped = Math.max(MIN_PRICE, Math.min(newVal, maxRef.current - MIN_GAP));
        onMinChange(clamped);
      },
    })
  ).current;

  const maxPan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        maxDragStart.current = {
          pageX: evt.nativeEvent.pageX,
          value: maxRef.current,
        };
      },
      onPanResponderMove: (evt) => {
        const deltaX = evt.nativeEvent.pageX - maxDragStart.current.pageX;
        const deltaPrice = pxToPrice(deltaX);
        const newVal = maxDragStart.current.value + deltaPrice;
        const clamped = Math.min(MAX_PRICE, Math.max(newVal, minRef.current + MIN_GAP));
        onMaxChange(clamped);
      },
    })
  ).current;

  const minPct = minVal / MAX_PRICE;
  const maxPct = maxVal / MAX_PRICE;

  return (
    <View style={{  paddingVertical: 8 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 24 }}>
        <Text style={{ fontSize: 14, color: "#0F172A", fontFamily: 'Roboto-Bold' }}>{formatPrice(minVal)}</Text>
        <Text style={{ fontSize: 14, color: "#0F172A", fontFamily: 'Roboto-Bold' }}>{formatPrice(maxVal)}</Text>
      </View>

      {/* Track wrapper — tall enough to comfortably hit thumbs */}
      <View style={{ height: THUMB + 8, justifyContent: "center", marginBottom: 15 }}>
        {/* Grey track */}
        <View
          style={{ height: 6, borderRadius: 3, backgroundColor: "#E5E7EB" }}
          onLayout={(e) => { trackWidth.current = e.nativeEvent.layout.width; }}
        >
          {/* Coloured active range */}
          <View
            style={{
              position: "absolute",
              top: 0, bottom: 0,
              left: `${minPct * 100}%`,
              right: `${(1 - maxPct) * 100}%`,
              backgroundColor: "#F87171",
              borderRadius: 3,
            }}
          />
        </View>

        {/* Min thumb — positioned over the track */}
        <View
          {...minPan.panHandlers}
          style={{
            position: "absolute",
            left: `${minPct * 100}%`,
            marginLeft: -(THUMB / 2),
            width: THUMB,
            height: THUMB,
            borderRadius: THUMB / 2,
            backgroundColor: "#fff",
            borderWidth: 2.5,
            borderColor: "#F87171",
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 5,
            elevation: 5,
            zIndex: minPct > 0.85 ? 3 : 2,
          }}
        >
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: "#F87171" }} />
        </View>

        {/* Max thumb */}
        <View
          {...maxPan.panHandlers}
          style={{
            position: "absolute",
            left: `${maxPct * 100}%`,
            marginLeft: -(THUMB / 2),
            width: THUMB,
            height: THUMB,
            borderRadius: THUMB / 2,
            backgroundColor: "#fff",
            borderWidth: 2.5,
            borderColor: "#F87171",
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 5,
            elevation: 5,
            zIndex: 2,
          }}
        >
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: "#F87171" }} />
        </View>
      </View>
    </View>
  );
}

export default function HomeSearchPrefsScreen() {
  const router = useRouter();
  const { data, updateField, updateCurrentStep } = useOnboardingData();
  const city = data.city || "Los Angeles";
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(830000);
  const [beds, setBeds] = useState(2);
  const [baths, setBaths] = useState(1);
  const [selectedNeighborhoods, setSelectedNeighborhoods] = useState<string[]>([
    "Chinatown",
    "Central LA",
    "Historic Core",
  ]);
  const [activePicker, setActivePicker] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showMapSearch, setShowMapSearch] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleNeighborhood = (n: string) => {
    setSelectedNeighborhoods((prev) =>
      prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]
    );
  };

  // Filter neighborhoods based on search query
  const filteredNeighborhoods = neighborhoods.filter(neighborhood =>
    neighborhood.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleMapSearch = () => {
    setShowMapSearch(true);
    // In a real app, this would open a map view
    // For now, we'll simulate adding neighborhoods from map selection
    setTimeout(() => {
      const mapSelectedNeighborhoods = ["Santa Monica", "Venice", "Marina Del Rey"];
      setSelectedNeighborhoods(prev => [...new Set([...prev, ...mapSelectedNeighborhoods])]);
      setShowMapSearch(false);
      setActivePicker(null);
    }, 2000);
  };

  const handleNext = () => {
    // Save home search preferences
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      updateField('homeSearchPrefs', {
        minPrice,
        maxPrice,
        beds,
        baths,
        selectedNeighborhoods
      });
      updateCurrentStep('workingWithAgent');
      router.push("/onboarding/Workingwithagent");
    }, 1200);
  };

  const listingsCount = 88;

  return (
    <View className="flex-1 bg-white">
      <ProgressBar 
        showBackButton={true} 
        onBackPress={() => router.back()}
      />

      <ScrollView className="flex-1 px-6 pt-8">
        <Text className="text-2xl text-slate-900 leading-tight mb-8" style={{ fontFamily: 'Roboto-Black' }}>
          Tell us about your home{"\n"}search in {city}
        </Text>

        <TouchableOpacity
          className="flex-row items-center justify-between py-4 border-b border-gray-100"
          onPress={() => setActivePicker(activePicker === "price" ? null : "price")}
        >
          <Text className="text-sm text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>Price range</Text>
          <View className="flex-row items-center">
            <Text className="text-sm text-slate-900 mr-1" style={{ fontFamily: 'Roboto-Bold' }}>
              {formatPrice(minPrice)} – {formatPrice(maxPrice)}
            </Text>
            <Entypo name="chevron-down" size={24} color="#6b7280" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-row items-center justify-between py-4 border-b border-gray-100"
          onPress={() => setActivePicker(activePicker === "beds" ? null : "beds")}
        >
          <Text className="text-sm text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>Beds, baths</Text>
          <View className="flex-row items-center">
            <Text className="text-sm text-slate-900 mr-1" style={{ fontFamily: 'Roboto-Bold' }}>
              {beds}+ bed, {baths > 0 ? `${baths}+` : "Any"} bath
            </Text>
            <Entypo name="chevron-down" size={24} color="#6b7280" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-row items-center justify-between py-4"
          onPress={() => setActivePicker(activePicker === "neighborhoods" ? null : "neighborhoods")}
        >
          <Text className="text-sm text-gray-500" style={{ fontFamily: 'Roboto-Regular' }}>Neighborhoods</Text>
          <View className="flex-row items-center">
            <Text className="text-sm text-slate-900 mr-1" style={{ fontFamily: 'Roboto-Bold' }}>
              {selectedNeighborhoods.length} added
            </Text>
            <Entypo name="chevron-down" size={24} color="#6b7280" />
          </View>
        </TouchableOpacity>

        <View className="flex-row flex-wrap gap-2 mt-2 mb-6">
          <TouchableOpacity
            className="flex-row items-center border border-gray-200 rounded-full px-3 py-2"
            onPress={() => setActivePicker("neighborhoods" as any)}
          >
            <Entypo name="plus" size={20} color="#3b82f6" />
            <Text className="text-sm font-semibold text-slate-900 ml-1" style={{ fontFamily: 'Roboto-Bold' }}>Add more</Text>
          </TouchableOpacity>
          {selectedNeighborhoods.map((n) => (
            <View key={n} className="flex-row items-center bg-blue-50 border border-blue-200 rounded-full px-3 py-2">
              <Entypo name="check" size={16} color="#3b82f6" />
              <Text className="text-sm text-slate-900 ml-1" style={{ fontFamily: 'Roboto-Bold' }}>{n}</Text>
            </View>
          ))}
        </View>

        <View className="h-16" />
      </ScrollView>

      <View className="px-6 pb-10 pt-3 bg-white border-t border-gray-100">
        <View className="flex-row items-center justify-center mb-3">
          <Entypo name="list" size={16} color="#9ca3af" />
          <Text className="text-sm text-gray-600 ml-1">
            <Text className="text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>{listingsCount}</Text> listings match your search
          </Text>
        </View>
        <TouchableOpacity
          className="bg-blue-500 rounded-full py-5 items-center"
          onPress={handleNext}
          activeOpacity={0.85}
        >
          {loading ? <LoadingDots /> : (
            <Text className="text-white text-base" style={{ fontFamily: 'Roboto-Bold' }}>Next</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Price picker bottom sheet ── */}
      <Modal visible={activePicker === "price"} transparent animationType="slide">
        <TouchableOpacity className="flex-1" activeOpacity={1} onPress={() => setActivePicker(null)} />
        <View
          className="bg-white rounded-t-3xl px-6 pb-10 pt-6"
          style={{ shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 20 }}
        >
          <Text className="text-lg text-slate-900 mb-1" style={{ fontFamily: 'Roboto-Bold' }}>Your price range</Text>

          <DraggablePriceSlider
            minVal={minPrice}
            maxVal={maxPrice}
            onMinChange={setMinPrice}
            onMaxChange={setMaxPrice}
          />

          <TouchableOpacity
            className="bg-blue-500 rounded-full py-5 items-center mt-4"
            onPress={() => setActivePicker(null)}
          >
            <Text className="text-white text-base" style={{ fontFamily: 'Roboto-Bold' }}>Next</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* ── Beds/Baths picker bottom sheet ── */}
      <Modal visible={activePicker === "beds"} transparent animationType="slide">
        <TouchableOpacity className="flex-1" activeOpacity={1} onPress={() => setActivePicker(null)} />
        <View
          className="bg-white rounded-t-3xl px-6 pb-10 pt-6"
          style={{ shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 20 }}
        >
          <Text className="text-lg text-slate-900 mb-6" style={{ fontFamily: 'Roboto-Bold' }}>How many beds + baths</Text>

          <View className="flex-row items-center justify-between mb-8">
            <Text className="text-sm text-gray-400" style={{ fontFamily: 'Roboto-Regular' }}>Bedrooms</Text>
            <View className="flex-row items-center gap-5">
              <TouchableOpacity
                className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center"
                onPress={() => setBeds(Math.max(0, beds - 1))}
              >
                <Entypo name="minus" size={20} color="#6b7280" />
              </TouchableOpacity>
              <Text className="text-base text-slate-900 w-8 text-center" style={{ fontFamily: 'Roboto-Bold' }}>
                {beds === 0 ? "Any" : `${beds}+`}
              </Text>
              <TouchableOpacity
                className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center"
                onPress={() => setBeds(beds + 1)}
              >
                <Entypo name="plus" size={20} color="#3b82f6" />
              </TouchableOpacity>
            </View>
          </View>

          <View className="flex-row items-center justify-between mb-8">
            <Text className="text-sm text-gray-400" style={{ fontFamily: 'Roboto-Regular' }}>Bathrooms</Text>
            <View className="flex-row items-center gap-5">
              <TouchableOpacity
                className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center"
                onPress={() => setBaths(Math.max(0, baths - 1))}
              >
                <Entypo name="minus" size={20} color="#6b7280" />
              </TouchableOpacity>
              <Text className="text-base text-slate-900 w-8 text-center" style={{ fontFamily: 'Roboto-Bold' }}>
                {baths === 0 ? "Any" : `${baths}+`}
              </Text>
              <TouchableOpacity
                className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center"
                onPress={() => setBaths(baths + 1)}
              >
                <Entypo name="plus" size={20} color="#3b82f6" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            className="bg-blue-500 rounded-full py-5 items-center"
            onPress={() => setActivePicker(null)}
          >
            <Text className="text-white text-base" style={{ fontFamily: 'Roboto-Bold' }}>Next</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* ── Neighborhood picker full screen ── */}
      <Modal visible={activePicker === "neighborhoods"} transparent animationType="slide">
        <View className="flex-1 bg-white">
          <View className="flex-row items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
            <TouchableOpacity onPress={() => setActivePicker(null)}>
              <Text className="text-gray-500 text-base" style={{ fontFamily: 'Roboto-Regular' }}>Cancel</Text>
            </TouchableOpacity>
            <Text className="text-base text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>Add neighborhood</Text>
            <TouchableOpacity onPress={() => setActivePicker(null)}>
              <Text className="text-blue-500 text-base font-semibold" style={{ fontFamily: 'Roboto-Bold' }}>Done</Text>
            </TouchableOpacity>
          </View>

          <View className="mx-5 mt-4 mb-4">
            <View className="bg-gray-100 rounded-full flex-row items-center px-4 py-3">
              <Entypo name="magnifying-glass" size={20} color="#9ca3af" />
              <TextInput
                className="flex-1 ml-3 text-sm text-slate-900"
                style={{ fontFamily: 'Roboto-Regular' }}
                placeholder="Search neighborhoods or zip codes..."
                placeholderTextColor="#9ca3af"
                value={searchQuery}
                onChangeText={setSearchQuery}
                clearButtonMode="while-editing"
              />
            </View>
            
            <TouchableOpacity
              className="flex-row items-center justify-center bg-blue-50 rounded-full px-4 py-2 mt-2"
              onPress={handleMapSearch}
            >
              <Entypo name="map" size={16} color="#3b82f6" />
              <Text className="text-blue-500 text-sm font-semibold ml-2" style={{ fontFamily: 'Roboto-Bold' }}>
                Search on Map
              </Text>
            </TouchableOpacity>
          </View>

          <Text className="text-xs text-gray-400 px-5 mb-3" style={{ fontFamily: 'Roboto-Bold' }}>NEIGHBORHOODS</Text>

          <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
            <View className="flex-row flex-wrap gap-2">
              {filteredNeighborhoods.map((n) => (
              <TouchableOpacity
                key={n}
                onPress={() => toggleNeighborhood(n)}
                className={`flex-row items-center rounded-full px-4 py-2 border ${
                  selectedNeighborhoods.includes(n) ? "bg-blue-500 border-blue-500" : "bg-white border-gray-200"
                }`}
              >
                {selectedNeighborhoods.includes(n) && (
                  <Entypo name="check" size={16} color="#ffffff" />
                )}
                <Text className={`text-sm ${selectedNeighborhoods.includes(n) ? "text-white" : "text-slate-900"}`} style={{ fontFamily: 'Roboto-Regular' }}>
                  {n}
                </Text>
              </TouchableOpacity>
            ))}
            </View>
          </ScrollView>
        </View>
      </Modal>

      <Modal visible={showMapSearch} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-white rounded-2xl p-6 mx-6 items-center">
            <View className="w-16 h-16 bg-blue-100 rounded-full items-center justify-center mb-4">
              <Entypo name="map" size={32} color="#3b82f6" />
            </View>
            <Text className="text-lg text-slate-900 mb-2" style={{ fontFamily: 'Roboto-Bold' }}>
              Searching Map...
            </Text>
            <Text className="text-sm text-gray-500 text-center mb-4" style={{ fontFamily: 'Roboto-Regular' }}>
              Finding neighborhoods in your area
            </Text>
            <LoadingDots />
          </View>
        </View>
      </Modal>
    </View>
  );
}

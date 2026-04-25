import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapSearchScreen() {
  const router = useRouter();
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [userLocation, setUserLocation] = useState({
    latitude: 34.0522,
    longitude: -118.2437,
  });
  const [clusters, setClusters] = useState([
    { lat: 34.55, lng: -118.55, count: 4 },
    { lat: 34.5, lng: -118.45, count: 158 },
    { lat: 34.5, lng: -118.3, count: 111 },
    { lat: 34.3, lng: -118.35, count: 222 },
    { lat: 34.3, lng: -118.2, count: 55 },
    { lat: 34.1, lng: -118.5, count: 588 },
    { lat: 34.05, lng: -118.25, count: 2014 },
    { lat: 34.0, lng: -118.4, count: 105 },
    { lat: 34.0, lng: -118.2, count: 575 },
    { lat: 33.95, lng: -118.1, count: 128 },
    { lat: 33.9, lng: -118.3, count: 623 },
    { lat: 33.9, lng: -118.05, count: 241 },
  ]);

  useEffect(() => {
    checkTooltipSeen();
    getLocation();
  }, []);

  const checkTooltipSeen = async () => {
    try {
      const hasSeenTooltip = await AsyncStorage.getItem('@map_tooltip_seen');
      if (!hasSeenTooltip) {
        setTooltipVisible(true);
      }
    } catch (error) {
      console.error('Error checking tooltip status:', error);
    }
  };

  const handleTooltipClose = async () => {
    setTooltipVisible(false);
    try {
      await AsyncStorage.setItem('@map_tooltip_seen', 'true');
    } catch (error) {
      console.error('Error saving tooltip status:', error);
    }
  };

  useEffect(() => {
    console.log('User location state updated:', userLocation);
    generateClustersAroundLocation(userLocation.latitude, userLocation.longitude);
  }, [userLocation]);

  const generateClustersAroundLocation = (lat: number, lng: number) => {
    const newClusters = [];
    for (let i = 0; i < 15; i++) {
      const latOffset = (Math.random() - 0.5) * 0.5;
      const lngOffset = (Math.random() - 0.5) * 0.5;
      const count = Math.floor(Math.random() * 2000) + 10;
      
      newClusters.push({
        lat: lat + latOffset,
        lng: lng + lngOffset,
        count: count,
      });
    }
    setClusters(newClusters);
  };

  const getLocation = async () => {
    try {
      let { status: existingStatus } = await Location.getForegroundPermissionsAsync();
      console.log('Existing location permission status:', existingStatus);
      
      if (existingStatus === 'granted') {
        // Permission already granted, get location directly
        let location = await Location.getCurrentPositionAsync({});
        console.log('Location retrieved:', location);
        setUserLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
        return;
      }
      
      // Permission not granted, request it
      let { status } = await Location.requestForegroundPermissionsAsync();
      console.log('Requested location permission status:', status);
      if (status !== 'granted') {
        Alert.alert(
          'Permission Denied',
          'Location permission is required to show listings near you.',
          [{ text: 'OK' }]
        );
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      console.log('Location retrieved after request:', location);
      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert(
        'Location Error',
        'Unable to get your current location. Using default location.',
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <View className="flex-1 bg-white">

      {/* MAP */}
      <MapView
        style={{ flex: 1 }}
        region={{
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
        pointerEvents={showMenu ? "none" : "auto"}
      >
        {clusters.map((c, i) => (
          <Marker
            key={i}
            coordinate={{ latitude: c.lat, longitude: c.lng }}
          >
            <View
              style={{
                backgroundColor: "#fff",
                paddingHorizontal: 10,
                paddingVertical: 6,
                borderRadius: 999,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 4,
                elevation: 4,
              }}
            >
              <Text style={{ color: "#0f172a", fontFamily: 'Roboto-Bold' }}>
                {c.count}
              </Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* SEARCH BAR */}
      <View className="absolute top-0 left-0 right-0 pt-14 px-4 z-10">
        <View className="flex-row items-center gap-2">

          {showSearchInput ? (
            <View className="flex-1 flex-row items-center bg-white rounded-full px-4 py-3 shadow">
              <Ionicons name="search" size={20} color="#9CA3AF" />
              <TextInput
                className="flex-1 ml-3 text-slate-900"
                placeholder="Address, city, zip"
                placeholderTextColor="#9CA3AF"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoFocus
                style={{ fontFamily: 'Roboto-Regular' }}
                onSubmitEditing={() => {
                  setShowSearchInput(false);
                  router.push({ pathname: '/screens/AllListings', params: { search: searchQuery } });
                }}
                returnKeyType="search"
              />
              <TouchableOpacity onPress={() => {
                setShowSearchInput(false);
                setSearchQuery('');
              }}>
                <Ionicons name="close" size={20} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity 
              className="flex-1 flex-row items-center bg-white rounded-full px-4 py-3 shadow"
              onPress={() => setShowSearchInput(true)}
            >
              <Ionicons name="search" size={20} color="#9CA3AF" />
              <Text className="text-gray-400 flex-1 ml-3" style={{ fontFamily: 'Roboto-Regular' }}>
                Address, city, zip
              </Text>
              <TouchableOpacity onPress={() => router.push('/screens/AllListings')}>
                <Text className="text-blue-500" style={{ fontFamily: 'Roboto-Bold' }}>
                  Filters
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            className="w-10 h-10 bg-white rounded-full items-center justify-center shadow relative"
            onPress={() => setShowMenu(!showMenu)}
          >
            <View className="gap-1">
              <View className="w-4 h-0.5 bg-black" />
              <View className="w-4 h-0.5 bg-black" />
              <View className="w-4 h-0.5 bg-black" />
            </View>
            <View className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </TouchableOpacity>

        </View>
      </View>

      {/* Menu Dropdown */}
      {showMenu && (
        <>
          <TouchableOpacity 
            className="absolute inset-0 z-50"
            activeOpacity={1}
            onPress={() => setShowMenu(false)}
          />
          <View className="absolute top-28 right-4 bg-white rounded-2xl shadow-lg p-4 w-48 z-50">
            <TouchableOpacity className="flex-row items-center py-2 border-b border-gray-100">
              <Ionicons name="heart-outline" size={20} color="#6B7280" />
              <Text className="ml-3 text-gray-700" style={{ fontFamily: 'Roboto-Regular' }}>
                Saved Homes
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center py-2 border-b border-gray-100">
              <Ionicons name="time-outline" size={20} color="#6B7280" />
              <Text className="ml-3 text-gray-700" style={{ fontFamily: 'Roboto-Regular' }}>
                Recent Searches
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center py-2 border-b border-gray-100">
              <Ionicons name="map-outline" size={20} color="#6B7280" />
              <Text className="ml-3 text-gray-700" style={{ fontFamily: 'Roboto-Regular' }}>
                Draw Search Area
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center py-2">
              <Ionicons name="settings-outline" size={20} color="#6B7280" />
              <Text className="ml-3 text-gray-700" style={{ fontFamily: 'Roboto-Regular' }}>
                Settings
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* TOOLTIP */}
      {tooltipVisible && (
        <View className="absolute bottom-32 left-4 right-4">
          <View className="bg-white rounded-2xl p-5 shadow-lg">
            <Text className="text-base mb-1" style={{ fontFamily: 'Roboto-Bold' }}>
              Safely tour any home
            </Text>
            <Text className="text-gray-500 text-sm mb-3" style={{ fontFamily: 'Roboto-Regular' }}>
              Take a private tour in person or over live video. So you see the home and stay safe.
            </Text>

            <TouchableOpacity onPress={handleTooltipClose}>
              <Text className="text-blue-500 text-right" style={{ fontFamily: 'Roboto-Bold' }}>
                Got it
              </Text>
            </TouchableOpacity>
          </View>

          {/* Arrow */}
          <View className="items-center -mt-1">
            <View
              style={{
                width: 0,
                height: 0,
                borderLeftWidth: 10,
                borderRightWidth: 10,
                borderTopWidth: 10,
                borderLeftColor: "transparent",
                borderRightColor: "transparent",
                borderTopColor: "#fff",
              }}
            />
          </View>
        </View>
      )}

      {/* ALL LISTINGS */}
      <TouchableOpacity 
        className="absolute bottom-20 left-0 right-0 items-center"
        onPress={() => router.push('/screens/AllListings')}
      >
        <View className="bg-white px-6 py-3 rounded-full shadow">
          <Text className="text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
            All listings ▾
          </Text>
        </View>
      </TouchableOpacity>

    </View>
  );
}
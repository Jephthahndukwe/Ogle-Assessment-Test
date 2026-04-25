import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AllListingsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [searchQuery, setSearchQuery] = useState(params.search as string || '');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', 'Price', 'Beds', 'Baths', 'Sqft'];

  const listings = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      price: '$450,000',
      address: '123 Main Street',
      city: 'Houston, TX',
      beds: 3,
      baths: 2,
      sqft: 1850,
      type: 'House',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      price: '$525,000',
      address: '456 Oak Avenue',
      city: 'Houston, TX',
      beds: 4,
      baths: 3,
      sqft: 2200,
      type: 'House',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      price: '$380,000',
      address: '789 Pine Road',
      city: 'Houston, TX',
      beds: 2,
      baths: 2,
      sqft: 1400,
      type: 'Condo',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      price: '$675,000',
      address: '321 Elm Street',
      city: 'Houston, TX',
      beds: 5,
      baths: 4,
      sqft: 3200,
      type: 'House',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      price: '$295,000',
      address: '654 Maple Drive',
      city: 'Houston, TX',
      beds: 2,
      baths: 1,
      sqft: 1100,
      type: 'Condo',
    },
  ];

  const filteredListings = listings.filter(listing => {
    const matchesSearch = 
      listing.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.price.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#1E40AF" />
          </TouchableOpacity>
          <Text className="text-xl text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
            All Listings
          </Text>
          <TouchableOpacity>
            <Ionicons name="heart-outline" size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-full px-4 py-3">
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            className="flex-1 ml-3 text-slate-900"
            placeholder="Search by address, city, or price"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={{ fontFamily: 'Roboto-Regular' }}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Pills */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          className="mt-4"
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full mr-2 ${
                selectedFilter === filter ? 'bg-blue-500' : 'bg-gray-200'
              }`}
            >
              <Text 
                className={`text-sm ${
                  selectedFilter === filter ? 'text-white' : 'text-gray-700'
                }`}
                style={{ fontFamily: 'Roboto-Medium' }}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Results Count */}
      <View className="px-6 py-3 bg-gray-50">
        <Text className="text-gray-600 text-sm" style={{ fontFamily: 'Roboto-Regular' }}>
          {filteredListings.length} listings found
        </Text>
      </View>

      {/* Listings */}
      <ScrollView className="flex-1 px-4 py-4">
        {filteredListings.length === 0 ? (
          <View className="flex-1 items-center justify-center py-20">
            <Ionicons name="search-outline" size={64} color="#D1D5DB" />
            <Text className="text-gray-500 text-lg mt-4 text-center" style={{ fontFamily: 'Roboto-Regular' }}>
              No listings found
            </Text>
            <Text className="text-gray-400 text-sm mt-2 text-center" style={{ fontFamily: 'Roboto-Regular' }}>
              Try adjusting your search or filters
            </Text>
          </View>
        ) : (
          filteredListings.map((listing) => (
            <TouchableOpacity
              key={listing.id}
              className="bg-white rounded-2xl mb-4 shadow-sm overflow-hidden"
              activeOpacity={0.9}
            >
              <Image
                source={{ uri: listing.image }}
                className="w-full h-48"
                resizeMode="cover"
              />
              <View className="p-4">
                <View className="flex-row justify-between items-start">
                  <Text className="text-xl text-slate-900 mb-1" style={{ fontFamily: 'Roboto-Bold' }}>
                    {listing.price}
                  </Text>
                  <TouchableOpacity>
                    <Ionicons name="heart-outline" size={24} color="#6B7280" />
                  </TouchableOpacity>
                </View>
                <Text className="text-gray-700 mb-1" style={{ fontFamily: 'Roboto-Regular' }}>
                  {listing.address}
                </Text>
                <Text className="text-gray-500 text-sm mb-3" style={{ fontFamily: 'Roboto-Regular' }}>
                  {listing.city}
                </Text>
                <View className="flex-row gap-4">
                  <View className="flex-row items-center">
                    <Ionicons name="bed" size={16} color="#6B7280" />
                    <Text className="text-gray-600 text-sm ml-1" style={{ fontFamily: 'Roboto-Regular' }}>
                      {listing.beds} beds
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Ionicons name="water" size={16} color="#6B7280" />
                    <Text className="text-gray-600 text-sm ml-1" style={{ fontFamily: 'Roboto-Regular' }}>
                      {listing.baths} baths
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Ionicons name="resize" size={16} color="#6B7280" />
                    <Text className="text-gray-600 text-sm ml-1" style={{ fontFamily: 'Roboto-Regular' }}>
                      {listing.sqft} sqft
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
        <View className="h-10" />
      </ScrollView>
    </View>
  );
}

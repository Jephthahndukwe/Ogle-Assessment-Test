import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FavoritesScreen() {
  const favorites = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      price: '$450,000',
      address: '123 Main Street',
      city: 'Houston, TX',
      beds: 3,
      baths: 2,
      sqft: 1850,
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      price: '$380,000',
      address: '789 Pine Road',
      city: 'Houston, TX',
      beds: 2,
      baths: 2,
      sqft: 1400,
    },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <Text className="text-2xl text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
          My Homes
        </Text>
        <Text className="text-gray-500 text-sm mt-1" style={{ fontFamily: 'Roboto-Regular' }}>
          Your saved properties
        </Text>
      </View>

      {favorites.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="heart-outline" size={64} color="#D1D5DB" />
          <Text className="text-gray-500 text-lg mt-4 text-center" style={{ fontFamily: 'Roboto-Regular' }}>
            No saved homes yet
          </Text>
          <Text className="text-gray-400 text-sm mt-2 text-center" style={{ fontFamily: 'Roboto-Regular' }}>
            Tap the heart icon on any listing to save it here
          </Text>
        </View>
      ) : (
        <ScrollView className="flex-1 px-4 py-4">
          {favorites.map((listing) => (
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
                <Text className="text-xl text-slate-900 mb-1" style={{ fontFamily: 'Roboto-Bold' }}>
                  {listing.price}
                </Text>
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
          ))}
        </ScrollView>
      )}

      <View className='h-10' />
    </View>
  );
}

import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FeedScreen() {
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
    },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <Text className="text-2xl text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
          Feed
        </Text>
        <Text className="text-gray-500 text-sm mt-1" style={{ fontFamily: 'Roboto-Regular' }}>
          Discover homes near you
        </Text>
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {listings.map((listing) => (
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

        <View className='h-10' />
      </ScrollView>
    </View>
  );
}

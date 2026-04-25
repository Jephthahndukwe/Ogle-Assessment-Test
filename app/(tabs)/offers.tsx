import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function OffersScreen() {
  const offers = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      address: '123 Main Street',
      city: 'Houston, TX',
      offerAmount: '$440,000',
      listPrice: '$450,000',
      status: 'Pending',
      statusColor: '#F59E0B',
      submittedDate: 'Apr 20, 2026',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      address: '456 Oak Avenue',
      city: 'Houston, TX',
      offerAmount: '$510,000',
      listPrice: '$525,000',
      status: 'Accepted',
      statusColor: '#10B981',
      submittedDate: 'Apr 15, 2026',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'time-outline';
      case 'Accepted':
        return 'checkmark-circle';
      case 'Rejected':
        return 'close-circle';
      default:
        return 'help-circle';
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <Text className="text-2xl text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
          My Offers
        </Text>
        <Text className="text-gray-500 text-sm mt-1" style={{ fontFamily: 'Roboto-Regular' }}>
          Track your property offers
        </Text>
      </View>

      {offers.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="document-text-outline" size={64} color="#D1D5DB" />
          <Text className="text-gray-500 text-lg mt-4 text-center" style={{ fontFamily: 'Roboto-Regular' }}>
            No offers yet
          </Text>
          <Text className="text-gray-400 text-sm mt-2 text-center" style={{ fontFamily: 'Roboto-Regular' }}>
            Make an offer on a property to track it here
          </Text>
        </View>
      ) : (
        <ScrollView className="flex-1 px-4 py-4">
          {offers.map((offer) => (
            <TouchableOpacity
              key={offer.id}
              className="bg-white rounded-2xl mb-4 shadow-sm overflow-hidden"
              activeOpacity={0.9}
            >
              <Image
                source={{ uri: offer.image }}
                className="w-full h-36"
                resizeMode="cover"
              />
              <View className="p-4">
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1">
                    <Text className="text-gray-700 mb-1" style={{ fontFamily: 'Roboto-Regular' }}>
                      {offer.address}
                    </Text>
                    <Text className="text-gray-500 text-sm" style={{ fontFamily: 'Roboto-Regular' }}>
                      {offer.city}
                    </Text>
                  </View>
                  <View 
                    className="px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${offer.statusColor}20` }}
                  >
                    <Text 
                      className="text-xs font-semibold"
                      style={{ fontFamily: 'Roboto-Medium', color: offer.statusColor }}
                    >
                      {offer.status}
                    </Text>
                  </View>
                </View>
                
                <View className="flex-row justify-between items-center mt-3 pt-3 border-t border-gray-100">
                  <View>
                    <Text className="text-gray-500 text-xs" style={{ fontFamily: 'Roboto-Regular' }}>
                      Your Offer
                    </Text>
                    <Text className="text-lg text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
                      {offer.offerAmount}
                    </Text>
                  </View>
                  <View className="text-right">
                    <Text className="text-gray-500 text-xs" style={{ fontFamily: 'Roboto-Regular' }}>
                      List Price
                    </Text>
                    <Text className="text-lg text-gray-600" style={{ fontFamily: 'Roboto-Regular' }}>
                      {offer.listPrice}
                    </Text>
                  </View>
                </View>

                <View className="flex-row items-center mt-3">
                  <Ionicons 
                    name={getStatusIcon(offer.status) as any} 
                    size={16} 
                    color={offer.statusColor} 
                  />
                  <Text className="text-gray-500 text-xs ml-2" style={{ fontFamily: 'Roboto-Regular' }}>
                    Submitted {offer.submittedDate}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

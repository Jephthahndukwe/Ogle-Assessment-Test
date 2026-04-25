import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ChatScreen() {
  const conversations = [
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      lastMessage: 'Thanks for showing me the property yesterday!',
      time: '2h ago',
      unread: 2,
    },
    {
      id: 2,
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      lastMessage: 'Is the offer still available?',
      time: '5h ago',
      unread: 0,
    },
    {
      id: 3,
      name: 'Emily Davis',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      lastMessage: 'I\'ll send over the documents tomorrow',
      time: '1d ago',
      unread: 0,
    },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <Text className="text-2xl text-slate-900" style={{ fontFamily: 'Roboto-Bold' }}>
          Chat
        </Text>
        <Text className="text-gray-500 text-sm mt-1" style={{ fontFamily: 'Roboto-Regular' }}>
          Your conversations
        </Text>
      </View>

      {conversations.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="chatbubbles-outline" size={64} color="#D1D5DB" />
          <Text className="text-gray-500 text-lg mt-4 text-center" style={{ fontFamily: 'Roboto-Regular' }}>
            No conversations yet
          </Text>
          <Text className="text-gray-400 text-sm mt-2 text-center" style={{ fontFamily: 'Roboto-Regular' }}>
            Start chatting with agents and sellers
          </Text>
        </View>
      ) : (
        <ScrollView className="flex-1">
          {conversations.map((conversation) => (
            <TouchableOpacity
              key={conversation.id}
              className="bg-white px-6 py-4 border-b border-gray-100 flex-row items-center"
              activeOpacity={0.7}
            >
              <View className="relative">
                <Image
                  source={{ uri: conversation.avatar }}
                  className="w-12 h-12 rounded-full"
                />
                {conversation.unread > 0 && (
                  <View className="absolute -top-1 -right-1 bg-blue-500 rounded-full w-5 h-5 items-center justify-center">
                    <Text className="text-white text-xs" style={{ fontFamily: 'Roboto-Bold' }}>
                      {conversation.unread}
                    </Text>
                  </View>
                )}
              </View>
              <View className="flex-1 ml-4">
                <View className="flex-row justify-between items-center">
                  <Text className="text-slate-900 font-semibold" style={{ fontFamily: 'Roboto-Bold' }}>
                    {conversation.name}
                  </Text>
                  <Text className="text-gray-400 text-xs" style={{ fontFamily: 'Roboto-Regular' }}>
                    {conversation.time}
                  </Text>
                </View>
                <Text 
                  className={`text-sm mt-1 ${conversation.unread > 0 ? 'text-slate-900' : 'text-gray-500'}`}
                  style={{ fontFamily: 'Roboto-Regular' }}
                  numberOfLines={1}
                >
                  {conversation.lastMessage}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

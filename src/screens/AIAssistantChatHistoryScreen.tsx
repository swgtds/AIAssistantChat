// AIAssistantChatHistoryScreen.tsx
// Screen to display previous AI conversation history

import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import {
  CometChatThemeProvider,
} from '@cometchat/chat-uikit-react-native';
import { CometChat } from '@cometchat/chat-sdk-react-native';
import { chatHistoryTheme } from '../config/AITheme';

// Navigation types
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type AIAssistantChatHistoryScreenProps = NativeStackScreenProps<RootStackParamList, 'AIAssistantChatHistory'>;

interface ChatHistoryItem {
  id: string;
  message: string;
  timestamp: Date;
  parentMessage?: CometChat.BaseMessage;
}

/**
 * AI Assistant Chat History Screen
 * Displays previous AI conversation threads
 */
const AIAssistantChatHistoryScreen: React.FC<AIAssistantChatHistoryScreenProps> = ({
  route,
  navigation,
}) => {
  const { user } = route.params;
  const [currentUser, setCurrentUser] = useState<CometChat.User>(user);
  const [chatHistory, setChatHistory] = useState<ChatHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('Loading AI Assistant Chat History for:', currentUser.getName());
    loadChatHistory();
  }, [currentUser]);

  /**
   * Load chat history from CometChat
   */
  const loadChatHistory = async () => {
    try {
      setLoading(true);
      
      // Build messages request to fetch conversation history
      const messagesRequest = new CometChat.MessagesRequestBuilder()
        .setUID(currentUser.getUid())
        .setLimit(50)
        .build();

      const messages = await messagesRequest.fetchPrevious();
      
      // Group messages by parent thread or create history items
      const historyItems: ChatHistoryItem[] = messages
        .filter((msg): msg is CometChat.TextMessage => msg.getType() === 'text')
        .map((msg, index) => {
          const textMsg = msg as CometChat.TextMessage;
          const text = textMsg.getText ? textMsg.getText() : '';
          return {
            id: msg.getId()?.toString() || index.toString(),
            message: text.substring(0, 100) + (text.length > 100 ? '...' : ''),
            timestamp: new Date(msg.getSentAt() * 1000),
            parentMessage: msg,
          };
        });

      setChatHistory(historyItems);
    } catch (error) {
      console.error('Error loading chat history:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle item click - navigate to specific chat thread
   */
  const handleItemClick = (item: ChatHistoryItem) => {
    navigation.navigate('AIAssistantChat', {
      user: currentUser,
      parentMessage: item.parentMessage,
    });
  };

  /**
   * Handle new chat button click
   */
  const handleNewChatClick = () => {
    navigation.navigate('AIAssistantChat', { user: currentUser });
  };

  /**
   * Handle close button click
   */
  const handleCloseClick = () => {
    navigation.goBack();
  };

  /**
   * Render a single chat history item
   */
  const renderHistoryItem = ({ item }: { item: ChatHistoryItem }) => (
    <TouchableOpacity
      style={styles.historyItem}
      onPress={() => handleItemClick(item)}
      activeOpacity={0.7}
    >
      <View style={styles.historyItemContent}>
        <Text style={styles.historyItemMessage} numberOfLines={2}>
          {item.message}
        </Text>
        <Text style={styles.historyItemTimestamp}>
          {item.timestamp.toLocaleDateString()} {item.timestamp.toLocaleTimeString()}
        </Text>
      </View>
      <View style={styles.historyItemArrow}>
        <Text style={styles.arrowText}>›</Text>
      </View>
    </TouchableOpacity>
  );

  /**
   * Render empty state
   */
  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>💬</Text>
      <Text style={styles.emptyTitle}>No Chat History</Text>
      <Text style={styles.emptySubtitle}>
        Start a new conversation with the AI Assistant
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <CometChatThemeProvider theme={chatHistoryTheme}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleCloseClick} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Chat History</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Chat History List */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        ) : (
          <FlatList
            data={chatHistory}
            renderItem={renderHistoryItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={renderEmptyState}
          />
        )}

        {/* New Chat Button */}
        <TouchableOpacity
          style={styles.newChatButton}
          onPress={handleNewChatClick}
          activeOpacity={0.8}
        >
          <Text style={styles.newChatButtonText}>+ Start New Chat</Text>
        </TouchableOpacity>
      </CometChatThemeProvider>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  closeButton: {
    padding: 8,
  },
  closeButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  headerSpacer: {
    width: 60,
  },
  listContent: {
    flexGrow: 1,
    paddingVertical: 8,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  historyItemContent: {
    flex: 1,
  },
  historyItemMessage: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
    marginBottom: 4,
  },
  historyItemTimestamp: {
    fontSize: 12,
    color: '#999999',
  },
  historyItemArrow: {
    marginLeft: 8,
  },
  arrowText: {
    fontSize: 24,
    color: '#CCCCCC',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666666',
  },
  newChatButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    margin: 16,
    alignItems: 'center',
  },
  newChatButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AIAssistantChatHistoryScreen;

// AIAssistantChatScreen.tsx
// Main screen for AI Agent chat with CometChat UIKit components

import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import {
  CometChatMessageHeader,
  CometChatMessageList,
  CometChatMessageComposer,
  CometChatThemeProvider,
} from '@cometchat/chat-uikit-react-native';
import { CometChat } from '@cometchat/chat-sdk-react-native';
import { aiAssistantTheme } from '../config/AITheme';
import { suggestedMessages, aiAssistantConfig } from '../config/AIAssistantConfig';

// Navigation types
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type AIAssistantChatScreenProps = NativeStackScreenProps<RootStackParamList, 'AIAssistantChat'>;

/**
 * Custom AI Greeting Component
 * Displayed when the chat is empty
 */
const getAIGreetingView = (): React.JSX.Element => (
  <View style={styles.greetingContainer}>
    <View style={styles.iconContainer}>
      <Text style={styles.iconText}>🤖</Text>
    </View>
    <Text style={styles.greetingTitle}>Welcome to AI Assistant</Text>
    <Text style={styles.greetingSubtitle}>
      I'm here to help! Ask me anything or choose from the suggested prompts below.
    </Text>
  </View>
);

/**
 * AI Assistant Chat Screen
 * Provides the main chat interface for interacting with AI agents
 */
const AIAssistantChatScreen: React.FC<AIAssistantChatScreenProps> = ({
  route,
  navigation,
}) => {
  const { user, parentMessage } = route.params;
  const [currentUser, setCurrentUser] = useState<CometChat.User>(user);

  useEffect(() => {
    initializeComponents();
  }, []);

  const initializeComponents = () => {
    // Set up AI-specific configurations
    console.log('Initializing AI Assistant Chat for user:', currentUser.getName());
  };

  /**
   * Handle new chat button click
   * Navigates to a fresh AI chat session
   */
  const handleNewChatClick = () => {
    // Replace current screen with new AI chat
    navigation.replace('AIAssistantChat', { user: currentUser });
  };

  /**
   * Handle chat history button click
   * Navigates to the chat history screen
   */
  const handleChatHistoryClick = () => {
    navigation.navigate('AIAssistantChatHistory', { user: currentUser });
  };

  /**
   * Handle back button press
   */
  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <CometChatThemeProvider theme={aiAssistantTheme}>
        {/* Message Header with AI agent info and controls */}
        <CometChatMessageHeader
          user={currentUser}
          onBack={handleBackPress}
        />

        {/* Message List for displaying AI conversation */}
        <View style={styles.messageListContainer}>
          <CometChatMessageList
            user={currentUser}
            parentMessageId={parentMessage?.getId()?.toString()}
            // AI-specific configurations
            EmptyView={getAIGreetingView}
          />
        </View>

        {/* Message Composer for sending messages to AI */}
        <CometChatMessageComposer
          user={currentUser}
          parentMessageId={parentMessage?.getId()?.toString()}
        />
      </CometChatThemeProvider>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  messageListContainer: {
    flex: 1,
  },
  greetingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconText: {
    fontSize: 40,
  },
  greetingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333333',
    textAlign: 'center',
  },
  greetingSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666666',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
});

export default AIAssistantChatScreen;

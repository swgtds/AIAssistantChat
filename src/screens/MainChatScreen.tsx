// MainChatScreen.tsx
// Main entry screen to launch AI Assistant chat

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { CometChat } from '@cometchat/chat-sdk-react-native';
import { CometChatUIKit, UIKitSettings } from '@cometchat/chat-uikit-react-native';
import { aiAssistantConfig, isAIAgent } from '../config/AIAssistantConfig';
import { COMETCHAT_CONSTANTS, TEST_USER } from '../config/CometChatConfig';

// Navigation types
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type MainChatScreenProps = NativeStackScreenProps<RootStackParamList, 'MainChat'>;

/**
 * Main Chat Screen
 * Entry point for launching AI Assistant chat and viewing history
 */
const MainChatScreen: React.FC<MainChatScreenProps> = ({ navigation }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<CometChat.User | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeCometChat();
  }, []);

  /**
   * Initialize CometChat SDK and UIKit
   */
  const initializeCometChat = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Initialize UIKit with proper settings
      const uikitSettings: UIKitSettings = {
        appId: COMETCHAT_CONSTANTS.APP_ID,
        authKey: COMETCHAT_CONSTANTS.AUTH_KEY,
        region: COMETCHAT_CONSTANTS.REGION,
        subscriptionType: CometChat.AppSettings.SUBSCRIPTION_TYPE_ALL_USERS as UIKitSettings['subscriptionType'],
      };

      await CometChatUIKit.init(uikitSettings);
      console.log('CometChat UIKit initialized successfully');

      // Login user
      const user = await CometChatUIKit.login({ uid: TEST_USER.UID });
      if (user) {
        setCurrentUser(user);
        console.log('User logged in:', user.getName());
      }

      setIsInitialized(true);
    } catch (err: any) {
      console.error('CometChat initialization error:', err);
      setError(err?.message || 'Failed to initialize CometChat');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Create or fetch AI user with @agentic role
   */
  const createAIUser = (): CometChat.User => {
    const aiUser = new CometChat.User(aiAssistantConfig.defaultAIUser.uid);
    aiUser.setName(aiAssistantConfig.defaultAIUser.name);
    aiUser.setRole(aiAssistantConfig.defaultAIUser.role);
    return aiUser;
  };

  /**
   * Launch AI Assistant Chat
   */
  const launchAIAssistantChat = async (parentMessage?: CometChat.BaseMessage) => {
    try {
      const aiUser = createAIUser();

      // Verify the user has @agentic role for AI agent
      if (isAIAgent(aiUser.getRole())) {
        navigation.navigate('AIAssistantChat', {
          user: aiUser,
          parentMessage: parentMessage,
        });
      } else {
        Alert.alert('Error', 'User is not an AI agent');
        console.warn('User is not an AI agent');
      }
    } catch (err) {
      console.error('Error launching AI chat:', err);
      Alert.alert('Error', 'Failed to launch AI chat');
    }
  };

  /**
   * Navigate to Chat History
   */
  const navigateToChatHistory = () => {
    const aiUser = createAIUser();
    navigation.navigate('AIAssistantChatHistory', { user: aiUser });
  };

  // Loading state
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Initializing CometChat...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Initialization Error</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={initializeCometChat}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
        <Text style={styles.configNote}>
          Make sure to update CometChatConfig.ts with your credentials
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Assistant Chat</Text>
        {currentUser && (
          <Text style={styles.headerSubtitle}>
            Logged in as: {currentUser.getName()}
          </Text>
        )}
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* AI Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.iconText}>🤖</Text>
        </View>

        <Text style={styles.welcomeTitle}>Welcome to AI Assistant</Text>
        <Text style={styles.welcomeSubtitle}>
          Start a conversation with our AI-powered assistant or view your previous chats.
        </Text>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => launchAIAssistantChat()}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>💬</Text>
            <Text style={styles.primaryButtonText}>Start AI Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={navigateToChatHistory}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>📜</Text>
            <Text style={styles.secondaryButtonText}>View Chat History</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Powered by CometChat UIKit v5
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  header: {
    backgroundColor: '#007AFF',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 8,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  iconText: {
    fontSize: 60,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 12,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#34C759',
  },
  secondaryButtonText: {
    color: '#34C759',
    fontSize: 18,
    fontWeight: '600',
  },
  buttonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999999',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666666',
  },
  errorIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginBottom: 16,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  configNote: {
    fontSize: 12,
    color: '#999999',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});

export default MainChatScreen;

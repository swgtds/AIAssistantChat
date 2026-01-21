// Navigation Types
// Type definitions for React Navigation stack

import { CometChat } from '@cometchat/chat-sdk-react-native';

/**
 * Root Stack Navigator Parameter List
 * Defines the params for each screen in the navigation stack
 */
export type RootStackParamList = {
  MainChat: undefined;
  AIAssistantChat: {
    user: CometChat.User;
    parentMessage?: CometChat.BaseMessage;
  };
  AIAssistantChatHistory: {
    user: CometChat.User;
  };
};

/**
 * Declare global navigation types for TypeScript
 */
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

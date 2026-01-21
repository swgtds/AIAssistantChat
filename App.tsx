/**
 * AI Assistant Chat App
 * Powered by CometChat UIKit v5
 *
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Screens
import {
  MainChatScreen,
  AIAssistantChatScreen,
  AIAssistantChatHistoryScreen,
} from './src/screens';

// Navigation types
import type { RootStackParamList } from './src/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="MainChat"
            screenOptions={{
              headerShown: false, // Hide default header since we use CometChatMessageHeader
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen
              name="MainChat"
              component={MainChatScreen}
              options={{
                title: 'AI Assistant',
              }}
            />
            <Stack.Screen
              name="AIAssistantChat"
              component={AIAssistantChatScreen}
              options={{
                title: 'AI Assistant Chat',
              }}
            />
            <Stack.Screen
              name="AIAssistantChatHistory"
              component={AIAssistantChatHistoryScreen}
              options={{
                title: 'Chat History',
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;

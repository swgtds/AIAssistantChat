# AI Assistant Chat

A React Native application with CometChat UIKit v5 integration for AI Agent chat functionality.

## Features

- **AI Assistant Chat Interface** - Interact with AI agents through a dedicated chat interface
- **Chat History Management** - View and continue previous AI conversations
- **Contextual Responses** - AI provides intelligent responses based on conversation context
- **Agent Detection** - Automatically detects AI agents via `@agentic` role
- **Custom Theming** - Beautiful UI with AI-specific theming

## Prerequisites

- React Native development environment set up
- Node.js >= 20
- CometChat account with valid App ID, Region, and Auth Key
- AI Agent configured in your CometChat dashboard

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure CometChat credentials in `src/config/CometChatConfig.ts`:
```typescript
export const COMETCHAT_CONSTANTS = {
  APP_ID: 'YOUR_APP_ID',
  REGION: 'YOUR_REGION', // e.g., 'us', 'eu', 'in'
  AUTH_KEY: 'YOUR_AUTH_KEY',
};
```

3. For iOS, install pods:
```bash
cd ios && pod install && cd ..
```

## Running the App

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

## Project Structure

```
src/
├── config/
│   ├── AITheme.ts              # AI-specific theme configuration
│   ├── AIAssistantConfig.ts    # AI tools and suggested messages
│   └── CometChatConfig.ts      # CometChat credentials
├── navigation/
│   └── types.ts                # Navigation type definitions
└── screens/
    ├── index.ts                # Screen exports
    ├── MainChatScreen.tsx      # Entry point with launch buttons
    ├── AIAssistantChatScreen.tsx    # Main AI chat interface
    └── AIAssistantChatHistoryScreen.tsx # Chat history view
```

## Components Used

| Component | Role |
|:----------|:-----|
| `AIAssistantChatScreen` | Main screen for AI agent chat |
| `AIAssistantChatHistoryScreen` | Displays previous AI conversation history |
| `CometChatMessageList` | Shows AI messages with threading support |
| `CometChatMessageComposer` | Input interface for AI conversations |
| `CometChatMessageHeader` | Header with AI agent info and controls |

## Customization

### Theme
Customize the AI chat appearance by modifying `src/config/AITheme.ts`.

### AI Configuration
Configure AI tools and suggested messages in `src/config/AIAssistantConfig.ts`.

## Implementation Flow

1. User opens app and sees MainChatScreen
2. User clicks "Start AI Chat" to launch AIAssistantChatScreen
3. Route params are parsed and agent chat is detected (Role must be "@agentic")
4. UI initializes with AI-specific theming
5. User can interact with AI agent via chat interface
6. User can view chat history via "View Chat History" button

## Dependencies

- `@cometchat/chat-sdk-react-native` - CometChat SDK
- `@cometchat/chat-uikit-react-native` - CometChat UIKit components
- `@react-navigation/native` - React Navigation
- `@react-navigation/native-stack` - Stack navigator
- `react-native-gesture-handler` - Gesture handling
- `react-native-screens` - Native screen management
- `react-native-safe-area-context` - Safe area handling

## License

MIT

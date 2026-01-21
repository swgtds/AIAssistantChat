// AIAssistantConfig.ts
// Configuration for AI Assistant tools and suggested messages

/**
 * AI Assistant Tools Configuration
 * These tools can be called by the AI agent to perform actions
 */
export const createAITools = () => {
  return {
    getCurrentWeather: (args: any) => {
      console.log('Weather tool called with:', args);
      // Handle weather tool action
      return { success: true, data: 'Weather data placeholder' };
    },
    getLocationInfo: (args: any) => {
      console.log('Location tool called with:', args);
      // Handle location tool action
      return { success: true, data: 'Location info placeholder' };
    },
    sendEmail: (args: any) => {
      console.log('Email tool called with:', args);
      // Handle email tool action
      return { success: true, data: 'Email sent' };
    },
    searchKnowledgeBase: (args: any) => {
      console.log('Knowledge base search called with:', args);
      // Handle knowledge base search
      return { success: true, data: 'Search results placeholder' };
    },
  };
};

/**
 * Suggested messages to display in the AI chat interface
 */
export const suggestedMessages = [
  'How can I help you today?',
  'What would you like to know?',
  'Tell me about your project',
  'Need help with something specific?',
  'Ask me anything!',
];

/**
 * AI Assistant Configuration
 */
export const aiAssistantConfig = {
  // Streaming speed for AI responses (milliseconds per character)
  streamingSpeed: 50,
  
  // Default suggested messages
  suggestedMessages,
  
  // AI Agent role identifier
  agentRole: '@agentic',
  
  // Default AI Assistant user configuration
  defaultAIUser: {
    uid: 'fb9e0acd-132c-4352-b8bc-bdb8a832843f',
    name: 'AI Assistant',
    role: '@agentic',
  },
};

/**
 * Check if a user is an AI agent
 */
export const isAIAgent = (userRole: string | undefined): boolean => {
  return userRole === aiAssistantConfig.agentRole;
};

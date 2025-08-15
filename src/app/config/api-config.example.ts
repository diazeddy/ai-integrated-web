// API Configuration Example
// Copy this file to api-config.ts and add your actual API keys
// The api-config.ts file is gitignored for security

export const API_CONFIG = {
  // OpenAI Configuration - Get your key from https://platform.openai.com/api-keys
  openaiApiKey: 'your-openai-api-key-here',
  
  // HuggingFace Configuration - Get your key from https://huggingface.co/settings/tokens
  huggingfaceApiKey: 'your-huggingface-api-key-here',
  
  // API Provider Selection
  useOpenAI: true, // Set to false to use HuggingFace instead
  
  // API Models
  openaiModel: 'gpt-3.5-turbo',
  huggingfaceModel: 'microsoft/DialoGPT-medium'
};

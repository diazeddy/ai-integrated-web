export const environment = {
  production: true,
  
  // AI API Configuration
  // Add your API keys here (this file is gitignored for security)
  openaiApiKey: '', // Add your OpenAI API key here  
  huggingfaceApiKey: '', // Add your HuggingFace API key here
  
  // API Provider Selection
  useOpenAI: true, // Set to false to use HuggingFace instead
  
  // API Models
  openaiModel: 'gpt-3.5-turbo',
  huggingfaceModel: 'microsoft/DialoGPT-medium'
};

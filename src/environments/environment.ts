// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  
  // AI API Configuration loaded from environment variables
  openaiApiKey: (globalThis as any)?.process?.env?.['OPENAI_API_KEY'] || '',
  huggingfaceApiKey: (globalThis as any)?.process?.env?.['HUGGINGFACE_API_KEY'] || '',
  
  // API Provider Selection
  useOpenAI: (globalThis as any)?.process?.env?.['USE_OPENAI'] !== 'false',
  
  // API Models
  openaiModel: (globalThis as any)?.process?.env?.['OPENAI_MODEL'] || 'gpt-3.5-turbo',
  huggingfaceModel: (globalThis as any)?.process?.env?.['HUGGINGFACE_MODEL'] || 'microsoft/DialoGPT-medium'
};

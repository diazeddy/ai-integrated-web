# 🔧 API Keys Setup Guide

Follow these simple steps to configure your AI API keys:

## 📝 Step 1: Add Your API Keys

Open the file `src/app/config/api-config.ts` and add your API keys:

### For OpenAI (Recommended):
```typescript
export const API_CONFIG = {
  openaiApiKey: 'sk-your-actual-openai-key-here', // Get from https://platform.openai.com/api-keys
  huggingfaceApiKey: '',
  useOpenAI: true,
  openaiModel: 'gpt-3.5-turbo',
  huggingfaceModel: 'microsoft/DialoGPT-medium'
};
```

### For HuggingFace:
```typescript
export const API_CONFIG = {
  openaiApiKey: '',
  huggingfaceApiKey: 'hf_your-actual-huggingface-key-here', // Get from https://huggingface.co/settings/tokens
  useOpenAI: false,
  openaiModel: 'gpt-3.5-turbo',
  huggingfaceModel: 'microsoft/DialoGPT-medium'
};
```

## 🚀 Step 2: Start the Application

```bash
npm start
```

## ✅ Step 3: Test the Application

1. Open your browser to `http://localhost:4200`
2. Send a test message
3. You should see real AI responses instead of mock messages!

## 🔒 Security Notes

- ✅ Your API keys are stored in a gitignored file
- ✅ They will never be committed to version control
- ✅ GitHub push protection compatible
- ✅ Safe to share your code without exposing secrets

## 🆘 Troubleshooting

### "No API keys configured" message
- Make sure you've added your actual API key to `src/app/config/api-config.ts`
- Restart the development server (`npm start`)

### API key not working
- Verify the key is correct (no extra spaces)
- Check your API quota and billing status
- Ensure you're using the right provider (OpenAI vs HuggingFace)

---

Happy coding! 🤖✨

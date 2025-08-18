# AI-Integrated Web Application

A modern, responsive web application built with Angular that allows users to interact with AI services (OpenAI or HuggingFace) through a clean chat interface. **Now with secure API key management!**

## 🚀 Features

- **Real-time AI Chat**: Interactive conversations with AI assistants
- **Multiple AI Providers**: Support for both OpenAI and HuggingFace APIs
- **Chat History**: Persistent conversation history stored locally
- **Responsive Design**: Beautiful UI that works on desktop and mobile
- **Loading States**: Visual feedback during API calls
- **Error Handling**: Comprehensive error management with user-friendly messages
- **Mock Mode**: Demo functionality without API keys
- **Secure Configuration**: API keys never committed to version control
- **Modern UI**: Clean, glassmorphic design with smooth animations

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Angular CLI** (will be installed with dependencies)

## 🛠️ Installation & Setup

### 1. Clone/Download the Repository

If you haven't already, ensure all the project files are in your project directory.

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Angular CLI (if not already installed)

```bash
npm install -g @angular/cli
```

### 4. Configure API Keys (Optional)

To use real AI responses instead of mock responses, you'll need to configure API keys securely:

#### Step 1: Create API Configuration File
1. Navigate to `src/app/config/`
2. Copy `api-config.example.ts` to `api-config.ts`:
   ```bash
   copy src/app/config/api-config.example.ts src/app/config/api-config.ts
   # On Mac/Linux: cp src/app/config/api-config.example.ts src/app/config/api-config.ts
   ```

#### Step 2: Add Your API Keys
Open `src/app/config/api-config.ts` and configure:

##### Option A: OpenAI API
```typescript
export const API_CONFIG = {
  openaiApiKey: 'your-openai-api-key-here', // Get from https://platform.openai.com/api-keys
  huggingfaceApiKey: '',
  useOpenAI: true, // Use OpenAI
  openaiModel: 'gpt-3.5-turbo',
  huggingfaceModel: 'microsoft/DialoGPT-medium'
};
```

##### Option B: HuggingFace API
```typescript
export const API_CONFIG = {
  openaiApiKey: '',
  huggingfaceApiKey: 'your-huggingface-api-key-here', // Get from https://huggingface.co/settings/tokens
  useOpenAI: false, // Use HuggingFace
  openaiModel: 'gpt-3.5-turbo',
  huggingfaceModel: 'microsoft/DialoGPT-medium'
};
```

**✅ Security Features:**
- `api-config.ts` is gitignored for security
- API keys never committed to version control
- GitHub push protection compatible
- Separate example file for reference

### 5. Start the Development Server

```bash
npm start
```

or

```bash
ng serve
```

The application will be available at `http://localhost:4200`

## 🎯 Usage

1. **Open the Application**: Navigate to `http://localhost:4200` in your web browser
2. **Start Chatting**: Type your message in the input field at the bottom
3. **Send Messages**: Click the "Send" button or press Enter
4. **View History**: All conversations are automatically saved and persist between sessions
5. **Clear History**: Use the "Clear" button in the header to reset the conversation
6. **Mobile Support**: The app is fully responsive and works great on mobile devices

## 🏗️ Project Structure

```
ai-integrated-web/
├── src/
│   ├── app/
│   │   ├── config/
│   │   │   ├── api-config.example.ts  # API configuration template
│   │   │   └── api-config.ts          # Your API keys (gitignored)
│   │   ├── models/
│   │   │   └── chat.model.ts          # Data models for chat messages
│   │   ├── services/
│   │   │   └── ai.service.ts          # AI API integration service
│   │   ├── app.component.ts           # Main component logic
│   │   ├── app.component.html         # Main component template
│   │   ├── app.component.css          # Main component styles
│   │   └── app.module.ts              # Angular module configuration
│   ├── index.html                     # Main HTML file
│   ├── main.ts                        # Angular bootstrap
│   └── styles.css                     # Global styles
├── env.template                       # Environment variables template
├── angular.json                       # Angular configuration
├── package.json                       # Dependencies and scripts
├── tsconfig.json                      # TypeScript configuration
└── README.md                          # This file
```

## 🎨 Key Features Explained

### Chat Interface
- **Real-time messaging**: Instant message display with typing indicators
- **Message history**: Conversations persist across browser sessions
- **Responsive design**: Optimized for both desktop and mobile devices

### AI Integration
- **Multiple providers**: Easy switching between OpenAI and HuggingFace
- **Error handling**: Graceful handling of API failures
- **Mock mode**: Functional demo without requiring API keys

### Security
- **Gitignored configuration**: API keys never committed to repository
- **GitHub protection**: Compatible with GitHub's push protection
- **Safe fallbacks**: Works in demo mode without configuration

### User Experience
- **Loading states**: Visual feedback during AI processing
- **Character counter**: Real-time input length tracking
- **Keyboard shortcuts**: Enter to send, Shift+Enter for new lines
- **Auto-scroll**: Automatic scrolling to latest messages

## 🔧 Customization

### Changing AI Providers
Edit `src/app/config/api-config.ts`:
```typescript
useOpenAI: true // true for OpenAI, false for HuggingFace
```

### Styling
- Global styles: `src/styles.css`
- Component styles: `src/app/app.component.css`
- The design uses CSS custom properties for easy theme customization

### API Configuration
- Model settings can be adjusted in the `api-config.ts` file
- Timeout and retry logic can be customized
- Additional AI providers can be added by extending the service

## 🚀 Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**:
   ```bash
   ng serve --port 4201
   ```

2. **Module not found errors**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **API key not working**:
   - Verify the API key is correct in `api-config.ts`
   - Check API quota and billing status
   - Ensure the service is set to the correct provider

4. **GitHub push protection errors**:
   - The `api-config.ts` file is gitignored
   - Never commit API keys to version control
   - Use the `api-config.example.ts` template instead

### Browser Support
- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security

This application implements several security best practices:

- **API keys are gitignored**: Never committed to version control
- **GitHub compatible**: Works with GitHub's secret scanning
- **Safe fallbacks**: Functions in demo mode without credentials
- **Example templates**: Secure setup guides without exposing secrets

## 📝 License

This project is available for educational and demonstration purposes.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify as needed for your own use cases.

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify all dependencies are correctly installed
3. Ensure you're using a supported Node.js version (16+)
4. Check that your API configuration follows the examples

---

**Happy Chatting! 🤖💬**
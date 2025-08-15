import { Injectable } from '@angular/core';
import { Observable, throwError, Observer } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiResponse } from '../models/chat.model';

// Try to import API config, fallback to empty config if not found
let API_CONFIG: any = {
  openaiApiKey: '',
  huggingfaceApiKey: '',
  useOpenAI: true,
  openaiModel: 'gpt-3.5-turbo',
  huggingfaceModel: 'microsoft/DialoGPT-medium'
};

try {
  // This import will only work if the user has created the api-config.ts file
  API_CONFIG = require('../config/api-config').API_CONFIG;
} catch (error) {
  console.warn('API config not found. Using mock responses. Please copy api-config.example.ts to api-config.ts and add your API keys.');
}

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private readonly OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
  private readonly HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium';
  
  // API keys loaded from config file (gitignored for security)
  private readonly OPENAI_API_KEY = API_CONFIG.openaiApiKey;
  private readonly HUGGINGFACE_API_KEY = API_CONFIG.huggingfaceApiKey;

  private useOpenAI = API_CONFIG.useOpenAI;

  constructor() {}

  sendMessage(prompt: string): Observable<ApiResponse> {
    if (this.useOpenAI && this.OPENAI_API_KEY) {
      return this.sendToOpenAI(prompt);
    } else if (!this.useOpenAI && this.HUGGINGFACE_API_KEY) {
      return this.sendToHuggingFace(prompt);
    } else {
      // Fallback to mock response if no API keys are provided
      return this.getMockResponse(prompt);
    }
  }

  private sendToOpenAI(prompt: string): Observable<ApiResponse> {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.OPENAI_API_KEY}`
    };

    const body = {
      model: API_CONFIG.openaiModel || 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.7
    };

    return new Observable<ApiResponse>((observer: Observer<ApiResponse>) => {
      fetch(this.OPENAI_API_URL, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body)
      })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data: any) => {
        if (data.choices && data.choices[0] && data.choices[0].message) {
          observer.next({
            content: data.choices[0].message.content.trim()
          });
        } else {
          observer.error(new Error('Invalid response format from OpenAI'));
        }
        observer.complete();
      })
      .catch((error: any) => {
        observer.error(error);
      });
    }).pipe(
      catchError((error: any) => {
        console.error('OpenAI API Error:', error);
        return throwError(() => new Error('Failed to get response from OpenAI. Please try again.'));
      })
    );
  }

  private sendToHuggingFace(prompt: string): Observable<ApiResponse> {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.HUGGINGFACE_API_KEY}`
    };

    const body = {
      inputs: prompt,
      parameters: {
        max_length: 500,
        temperature: 0.7,
        do_sample: true
      }
    };

    return new Observable<ApiResponse>((observer: Observer<ApiResponse>) => {
      fetch(this.HUGGINGFACE_API_URL, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body)
      })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data: any) => {
        if (data && data[0] && data[0].generated_text) {
          observer.next({
            content: data[0].generated_text.trim()
          });
        } else {
          observer.error(new Error('Invalid response format from HuggingFace'));
        }
        observer.complete();
      })
      .catch((error: any) => {
        observer.error(error);
      });
    }).pipe(
      catchError((error: any) => {
        console.error('HuggingFace API Error:', error);
        return throwError(() => new Error('Failed to get response from HuggingFace. Please try again.'));
      })
    );
  }

  private getMockResponse(prompt: string): Observable<ApiResponse> {
    const mockResponses = [
      "I'm a mock AI assistant. To use real AI responses, please set up your API keys following the README instructions.",
      "This is a demo response. Check the README.md file for API key setup instructions.",
      "Hello! I'm responding with a mock message. Configure your API keys to get real AI responses.",
      "This is a simulated response. Please add your API keys to api-config.ts for real AI interactions.",
      "Demo mode active. Follow the setup guide in README.md to connect to real AI services."
    ];

    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    
    return new Observable<ApiResponse>((observer: Observer<ApiResponse>) => {
      setTimeout(() => {
        observer.next({
          content: `${randomResponse}\n\nYou asked: "${prompt}"`
        });
        observer.complete();
      }, 1000 + Math.random() * 2000);
    });
  }

  setApiProvider(useOpenAI: boolean): void {
    this.useOpenAI = useOpenAI;
  }

  isConfigured(): boolean {
    return (this.useOpenAI && !!this.OPENAI_API_KEY) || 
           (!this.useOpenAI && !!this.HUGGINGFACE_API_KEY);
  }
}
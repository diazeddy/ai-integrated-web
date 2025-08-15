import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { AiService } from './services/ai.service';
import { ChatMessage, ChatHistory } from './models/chat.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, AfterViewChecked {
  @ViewChild('chatContainer') private chatContainer!: ElementRef;

  title = 'AI Chat Assistant';
  currentPrompt = '';
  isLoading = false;
  errorMessage = '';
  chatHistory: ChatMessage[] = [];
  
  private shouldScrollToBottom = false;

  constructor(private aiService: AiService) {}

  ngOnInit(): void {
    this.loadChatHistory();
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  onSubmit(): void {
    if (!this.currentPrompt.trim() || this.isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: this.generateId(),
      type: 'user',
      content: this.currentPrompt.trim(),
      timestamp: new Date()
    };

    this.chatHistory.push(userMessage);
    this.shouldScrollToBottom = true;
    
    const promptToSend = this.currentPrompt.trim();
    this.currentPrompt = '';
    this.isLoading = true;
    this.errorMessage = '';

    this.aiService.sendMessage(promptToSend).subscribe({
      next: (response) => {
        const assistantMessage: ChatMessage = {
          id: this.generateId(),
          type: 'assistant',
          content: response.content,
          timestamp: new Date()
        };

        this.chatHistory.push(assistantMessage);
        this.shouldScrollToBottom = true;
        this.isLoading = false;
        this.saveChatHistory();
      },
      error: (error) => {
        this.errorMessage = error.message || 'An error occurred while processing your request.';
        this.isLoading = false;
        console.error('AI Service Error:', error);
      }
    });
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSubmit();
    }
  }

  clearChat(): void {
    if (confirm('Are you sure you want to clear the chat history?')) {
      this.chatHistory = [];
      this.errorMessage = '';
      this.saveChatHistory();
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private scrollToBottom(): void {
    try {
      if (this.chatContainer) {
        this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Error scrolling to bottom:', err);
    }
  }

  private saveChatHistory(): void {
    try {
      const chatData: ChatHistory = {
        messages: this.chatHistory
      };
      localStorage.setItem('ai-chat-history', JSON.stringify(chatData));
    } catch (error) {
      console.error('Error saving chat history:', error);
    }
  }

  private loadChatHistory(): void {
    try {
      const savedData = localStorage.getItem('ai-chat-history');
      if (savedData) {
        const chatData: ChatHistory = JSON.parse(savedData);
        this.chatHistory = chatData.messages.map(msg => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }));
        this.shouldScrollToBottom = true;
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
      this.chatHistory = [];
    }
  }

  formatTime(timestamp: Date): string {
    return timestamp.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }

  get isApiConfigured(): boolean {
    return this.aiService.isConfigured();
  }
}

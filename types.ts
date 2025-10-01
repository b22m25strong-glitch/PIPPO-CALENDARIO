
export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD format
  time: string; // HH:MM format
  description: string;
}

export enum MessageSender {
  USER = 'user',
  AI = 'ai',
  SYSTEM = 'system',
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: string;
}

export type VoiceStatus = 'inactive' | 'initializing' | 'listening' | 'processing' | 'error';

export interface AppState {
  events: CalendarEvent[];
  chatMessages: ChatMessage[];
  wakeWord: string;
  dailySummaryTime: string; // HH:MM format
  voiceStatus: VoiceStatus;
}

export type AppAction =
  | { type: 'SET_EVENTS'; payload: CalendarEvent[] }
  | { type: 'ADD_EVENT'; payload: CalendarEvent }
  | { type: 'UPDATE_EVENT'; payload: CalendarEvent }
  | { type: 'DELETE_EVENT'; payload: string }
  | { type: 'ADD_CHAT_MESSAGE'; payload: ChatMessage }
  | { type: 'SET_WAKE_WORD'; payload: string }
  | { type: 'SET_DAILY_SUMMARY_TIME'; payload: string }
  | { type: 'SET_VOICE_STATUS'; payload: VoiceStatus };

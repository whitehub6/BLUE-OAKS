import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  colSpan?: string;
  bgImage?: string;
  theme: 'dark' | 'light';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface AIState {
  isOpen: boolean;
  messages: ChatMessage[];
  isLoading: boolean;
}
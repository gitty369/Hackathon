
export type Language = 'en' | 'hi' | 'te' | 'ta' | 'bn' | 'mr';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  sources?: Array<{ title: string; uri: string }>;
}

export interface FundingData {
  year: string;
  amount: number;
  deals: number;
}

export interface Investor {
  name: string;
  focus: string[];
  location: string;
  stage: string;
}

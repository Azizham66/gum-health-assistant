export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface ParsedReply {
  answer: string;
  sources?: string[];
  warning?: string;
  title?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

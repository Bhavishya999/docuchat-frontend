export interface Document {
  id: string;
  name: string;
  size: number;
  createdAt: string;
  chunks: number;
  status: 'COMPLETED';
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ChatSource {
  documentName: string;
  excerpt: string;
}

export type MessageRole = 'user' | 'assistant';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  sources?: ChatSource[];
  isError?: boolean;
}

export interface ConversationMessage {
  role: MessageRole;
  content: string;
}

// ─── API response shapes (mirror backend contract) ────────────────────────────

export type ApiSuccess<T, M = Record<string, unknown>> = {
  success: true;
  data: T;
  meta?: M;
};

export type ApiError = {
  success: false;
  error: { code: string; message: string };
};

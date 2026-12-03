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

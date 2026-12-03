import axios, { AxiosError } from 'axios';
import type {
  Document,
  Pagination,
  ChatSource,
  ConversationMessage,
  ApiSuccess,
} from '../types/index';

const client = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL ?? 'http://localhost:5000'}/api/v1`,
  timeout: 60_000,
});

function extractError(err: unknown): string {
  if (err instanceof AxiosError) {
    // New contract: { success: false, error: { code, message } }
    const apiMessage = err.response?.data?.error?.message;
    if (apiMessage) return apiMessage;
    return err.message;
  }
  return 'An unexpected error occurred';
}

function unwrap<T>(response: ApiSuccess<T>): T {
  return response.data;
}

// ─── Upload ───────────────────────────────────────────────────────────────────

export async function uploadDocument(
  file: File,
): Promise<{ documentId: string; documentName: string; chunks: number }> {
  try {
    const form = new FormData();
    form.append('file', file);
    const { data } = await client.post<ApiSuccess<{ documentId: string; documentName: string; chunks: number }>>(
      '/upload',
      form,
    );
    return unwrap(data);
  } catch (err) {
    throw new Error(extractError(err));
  }
}

// ─── Documents ────────────────────────────────────────────────────────────────

export async function fetchDocuments(
  page: number,
  limit: number,
): Promise<{ documents: Document[]; pagination: Pagination }> {
  try {
    const { data } = await client.get<
      ApiSuccess<{ documents: Document[] }, { page: number; limit: number; total: number; totalPages: number }>
    >('/documents', { params: { page, limit } });

    return {
      documents: unwrap(data).documents,
      pagination: (data.meta as Pagination) ?? { page, limit, total: 0, totalPages: 1 },
    };
  } catch (err) {
    throw new Error(extractError(err));
  }
}

export async function deleteDocument(id: string): Promise<void> {
  try {
    await client.delete(`/documents/${id}`);
  } catch (err) {
    throw new Error(extractError(err));
  }
}

// ─── Chat ─────────────────────────────────────────────────────────────────────

export async function sendQuestion(
  question: string,
  history: ConversationMessage[] = [],
): Promise<{ answer: string; sources: ChatSource[] }> {
  try {
    const { data } = await client.post<ApiSuccess<{ answer: string; sources: ChatSource[] }>>(
      '/chat',
      { question, history },
    );
    return unwrap(data);
  } catch (err) {
    throw new Error(extractError(err));
  }
}

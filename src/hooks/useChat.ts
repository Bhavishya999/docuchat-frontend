import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { sendQuestion } from '../services/api';
import type { Message } from '../types/index';

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, setIsPending] = useState(false);

  const ask = useCallback(async (question: string) => {
    const userMessage: Message = { id: uuidv4(), role: 'user', content: question };
    setMessages(prev => [...prev, userMessage]);
    setIsPending(true);

    try {
      const { answer, sources } = await sendQuestion(question);
      const assistantMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: answer,
        sources,
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      const errorMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: err instanceof Error ? err.message : 'Something went wrong',
        isError: true,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsPending(false);
    }
  }, []);

  const clearMessages = useCallback(() => setMessages([]), []);

  const lastWasError = messages.length > 0 && messages[messages.length - 1].isError === true;
  const questionCount = messages.filter(m => m.role === 'user').length;
  const hasMessages = messages.length > 0;

  return { messages, isPending, lastWasError, questionCount, hasMessages, ask, clearMessages };
}

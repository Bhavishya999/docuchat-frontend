import { useState, useCallback, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { sendQuestion } from '../services/api';
import type { Message, ConversationMessage } from '../types/index';

const MAX_HISTORY = 20; // 10 exchanges sent to the backend

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, setIsPending] = useState(false);

  // Ref always points to the current messages without breaking the stable callback
  const messagesRef = useRef<Message[]>([]);
  messagesRef.current = messages;

  const ask = useCallback(async (question: string) => {
    // Build history from non-error messages before the new question
    const history: ConversationMessage[] = messagesRef.current
      .filter(m => !m.isError)
      .slice(-MAX_HISTORY)
      .map(m => ({ role: m.role, content: m.content }));

    const userMessage: Message = { id: uuidv4(), role: 'user', content: question };
    setMessages(prev => [...prev, userMessage]);
    setIsPending(true);

    try {
      const { answer, sources } = await sendQuestion(question, history);
      setMessages(prev => [
        ...prev,
        { id: uuidv4(), role: 'assistant', content: answer, sources },
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: uuidv4(),
          role: 'assistant',
          content: err instanceof Error ? err.message : 'Something went wrong. Please try again.',
          isError: true,
        },
      ]);
    } finally {
      setIsPending(false);
    }
  }, []);

  const clearMessages = useCallback(() => setMessages([]), []);

  const lastWasError   = messages.length > 0 && messages[messages.length - 1].isError === true;
  const questionCount  = messages.filter(m => m.role === 'user').length;
  const hasMessages    = messages.length > 0;

  return { messages, isPending, lastWasError, questionCount, hasMessages, ask, clearMessages };
}

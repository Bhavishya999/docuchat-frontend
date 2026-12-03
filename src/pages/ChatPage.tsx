import { ChatInterface } from '../components/ChatInterface';
import { useChat } from '../hooks/useChat';
import { useDocuments } from '../hooks/useDocuments';

export function ChatPage() {
  const { documents, isEmpty, isLoading } = useDocuments(1, 1);
  const { messages, isPending, lastWasError, questionCount, ask, clearMessages } = useChat();

  return (
    <ChatInterface
      messages={messages}
      isPending={isPending}
      lastWasError={lastWasError}
      questionCount={questionCount}
      hasDocuments={!isLoading && !isEmpty && documents.length > 0}
      onAsk={ask}
      onClear={clearMessages}
    />
  );
}

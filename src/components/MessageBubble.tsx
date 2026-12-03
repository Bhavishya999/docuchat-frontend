import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Check, FileText } from 'lucide-react';
import type { Message } from '../types/index';

interface Props {
  message: Message;
}

export function MessageBubble({ message }: Props) {
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';
  const hasSources = (message.sources?.length ?? 0) > 0;

  async function handleCopy() {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-5`}>
      {/* Avatar */}
      <div
        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
        style={
          isUser
            ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff' }
            : message.isError
            ? { background: '#3b1a1a', color: '#f87171' }
            : { background: 'linear-gradient(135deg, #1e1e40, #2a1a4a)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.3)' }
        }
      >
        {isUser ? 'You' : message.isError ? '!' : 'AI'}
      </div>

      <div className={`flex flex-col gap-1 max-w-[76%] ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Bubble */}
        <div
          className="px-4 py-3 rounded-2xl text-sm leading-relaxed"
          style={
            isUser
              ? {
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: '#fff',
                  borderRadius: '1rem 0.25rem 1rem 1rem',
                }
              : message.isError
              ? {
                  background: '#2a1010',
                  color: '#f87171',
                  border: '1px solid #3b1a1a',
                  borderRadius: '0.25rem 1rem 1rem 1rem',
                }
              : {
                  background: 'var(--bg-raised)',
                  color: 'var(--text-1)',
                  border: '1px solid var(--border-mid)',
                  borderRadius: '0.25rem 1rem 1rem 1rem',
                }
          }
        >
          {isUser ? (
            message.content
          ) : (
            <div className="prose prose-invert prose-sm max-w-none
              [&_p]:mb-2 [&_p:last-child]:mb-0
              [&_ul]:mb-2 [&_ul]:pl-4 [&_ul>li]:mb-1 [&_ul>li]:list-disc
              [&_ol]:mb-2 [&_ol]:pl-4 [&_ol>li]:mb-1 [&_ol>li]:list-decimal
              [&_code]:bg-[#13131f] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_code]:text-purple-300 [&_code]:border [&_code]:border-[#2a2a40]
              [&_pre]:bg-[#13131f] [&_pre]:p-3 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-[#2a2a40] [&_pre]:mb-2
              [&_pre_code]:bg-transparent [&_pre_code]:border-0 [&_pre_code]:p-0
              [&_strong]:text-white [&_strong]:font-semibold
              [&_em]:text-[#c4c4d4]
              [&_h1]:text-white [&_h1]:font-bold [&_h1]:text-base [&_h1]:mb-2
              [&_h2]:text-white [&_h2]:font-semibold [&_h2]:text-sm [&_h2]:mb-1.5
              [&_h3]:text-white [&_h3]:font-semibold [&_h3]:text-xs [&_h3]:mb-1
              [&_blockquote]:border-l-2 [&_blockquote]:border-[#6366f1] [&_blockquote]:pl-3 [&_blockquote]:text-[#9b9bb8] [&_blockquote]:italic
              [&_hr]:border-[#2a2a40] [&_hr]:my-3">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {/* Copy button — AI messages only */}
        {!isUser && !message.isError && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs px-2 py-1 rounded-lg transition-all"
            style={{ color: copied ? '#34d399' : '#4b4b6a' }}
            onMouseEnter={e => { if (!copied) (e.currentTarget as HTMLButtonElement).style.color = '#6b6b8a'; }}
            onMouseLeave={e => { if (!copied) (e.currentTarget as HTMLButtonElement).style.color = '#4b4b6a'; }}
            aria-label="Copy message"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}

        {/* Sources toggle */}
        {hasSources && (
          <div className="w-full">
            <button
              onClick={() => setSourcesOpen(o => !o)}
              className="text-xs font-medium flex items-center gap-1.5 mt-0.5 px-2 py-1 rounded-lg transition-all"
              style={{ color: '#8b5cf6', background: sourcesOpen ? 'rgba(139,92,246,0.08)' : 'transparent' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(139,92,246,0.08)'; }}
              onMouseLeave={e => { if (!sourcesOpen) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
            >
              <FileText size={11} />
              {message.sources!.length} source{message.sources!.length > 1 ? 's' : ''}
              <span className="ml-0.5">{sourcesOpen ? '▾' : '▸'}</span>
            </button>

            {sourcesOpen && (
              <div className="mt-1.5 space-y-1.5 max-w-sm">
                {message.sources!.map((src, i) => (
                  <div
                    key={i}
                    className="rounded-xl px-3 py-2.5 text-xs"
                    style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)' }}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <FileText size={10} style={{ color: '#6366f1', flexShrink: 0 }} />
                      <p className="font-semibold truncate" style={{ color: '#a5b4fc' }}>
                        {src.documentName}
                      </p>
                    </div>
                    <p className="leading-relaxed line-clamp-3" style={{ color: '#6b6b8a', fontStyle: 'italic' }}>
                      "{src.excerpt}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

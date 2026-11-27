import { useState, useEffect, useRef } from 'react';
import { Send, Compass, User, Bot, Plus } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useAgent } from '../hooks/useAgent';
import Navbar from '../components/layout/Navbar';
import Button from '../components/ui/Button';

const suggestedQuestions = [
    'What skills should I prioritize for a Senior Engineer role?',
    'How should I structure a 90-day career transition plan?',
    'Review my current skill set and identify the biggest gaps',
    'Give me practical system design interview preparation advice'
];

export default function AIChat() {
    const { chat } = useAgent();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [sessionId, setSessionId] = useState(null);
    const [sending, setSending] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, sending]);

    const handleSend = async (messageText = input) => {
        const cleanText = messageText.trim();
        if (!cleanText || sending) return;

        setMessages((prev) => [...prev, { role: 'user', content: cleanText }]);
        setInput('');
        setSending(true);

        try {
            const response = await chat(cleanText, sessionId);
            if (response?.success) {
                if (response.sessionId) setSessionId(response.sessionId);
                setMessages((prev) => [
                    ...prev,
                    { role: 'assistant', content: response.response || 'No response generated.' }
                ]);
            } else {
                setMessages((prev) => [
                    ...prev,
                    { role: 'assistant', content: response?.error || 'Unable to generate a response right now. Please try again.' }
                ]);
            }
        } catch (error) {
            console.error('Chat error:', error);
            setMessages((prev) => [
                ...prev,
                { role: 'assistant', content: 'A temporary connection issue occurred. Please send your message again.' }
            ]);
        } finally {
            setSending(false);
        }
    };

    const handleNewChat = () => {
        setMessages([]);
        setSessionId(null);
        setInput('');
    };

    return (
        <div className="h-screen flex flex-col bg-[var(--color-bg-primary)]">
            <Navbar />

            <main className="flex-1 pt-16 flex flex-col overflow-hidden">
                {/* Sub-header when conversation is active */}
                {messages.length > 0 && (
                    <div className="border-b border-[var(--color-border-primary)] bg-[var(--color-bg-secondary)] px-4 py-2.5">
                        <div className="max-w-3xl mx-auto flex items-center justify-between">
                            <span className="text-xs font-semibold text-[var(--color-text-secondary)]">
                                Career Advisor Session
                            </span>
                            <Button variant="ghost" size="sm" onClick={handleNewChat} icon={Plus}>
                                New chat
                            </Button>
                        </div>
                    </div>
                )}

                {/* Messages Scroll Area */}
                <div className="flex-1 overflow-y-auto px-4">
                    <div className="max-w-3xl mx-auto py-8">
                        {messages.length === 0 ? (
                            <div className="flex flex-col items-center justify-center min-h-[58vh] text-center">
                                <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary-lighter)] border border-[var(--color-primary)]/20 flex items-center justify-center mb-5">
                                    <Compass className="w-7 h-7 text-[var(--color-primary)]" />
                                </div>
                                <h1 className="heading-2 mb-2">Career Advisor</h1>
                                <p className="body mb-8 max-w-md">
                                    Ask practical questions about role transitions, skill prioritization, interview preparation, or offer strategy.
                                </p>

                                <div className="grid sm:grid-cols-2 gap-3 w-full max-w-2xl">
                                    {suggestedQuestions.map((q) => (
                                        <button
                                            key={q}
                                            type="button"
                                            onClick={() => handleSend(q)}
                                            className="p-4 rounded-xl text-left bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] hover:border-[var(--color-primary)] transition-colors"
                                        >
                                            <p className="text-sm font-medium text-[var(--color-text-primary)] leading-snug">
                                                {q}
                                            </p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6 pb-4">
                                {messages.map((msg, i) => (
                                    <div key={i} className="flex gap-3.5">
                                        <div className="shrink-0 mt-0.5">
                                            {msg.role === 'assistant' ? (
                                                <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
                                                    <Bot className="w-4 h-4 text-white" />
                                                </div>
                                            ) : (
                                                <div className="w-8 h-8 rounded-lg bg-[var(--color-secondary)] flex items-center justify-center">
                                                    <User className="w-4 h-4 text-white" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-semibold text-[var(--color-text-tertiary)] mb-1">
                                                {msg.role === 'assistant' ? 'Career Advisor' : 'You'}
                                            </p>
                                            <div className="p-4 rounded-2xl bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] text-sm text-[var(--color-text-primary)] leading-relaxed">
                                                {msg.role === 'assistant' ? (
                                                    <ReactMarkdown
                                                        components={{
                                                            h1: ({ node, ...props }) => <h1 className="text-lg font-bold mb-2 text-[var(--color-text-primary)]" {...props} />,
                                                            h2: ({ node, ...props }) => <h2 className="text-base font-bold mt-3 mb-2 text-[var(--color-text-primary)]" {...props} />,
                                                            h3: ({ node, ...props }) => <h3 className="text-sm font-bold mt-3 mb-1.5 text-[var(--color-text-primary)]" {...props} />,
                                                            p: ({ node, ...props }) => <p className="mb-2.5 last:mb-0" {...props} />,
                                                            ul: ({ node, ...props }) => <ul className="list-disc pl-5 mb-2.5 space-y-1" {...props} />,
                                                            ol: ({ node, ...props }) => <ol className="list-decimal pl-5 mb-2.5 space-y-1" {...props} />,
                                                            li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
                                                            strong: ({ node, ...props }) => <strong className="font-semibold text-[var(--color-text-primary)]" {...props} />,
                                                            code: ({ node, inline, ...props }) =>
                                                                inline ? (
                                                                    <code className="px-1.5 py-0.5 bg-[var(--color-bg-tertiary)] rounded text-xs font-mono text-[var(--color-primary-dark)]" {...props} />
                                                                ) : (
                                                                    <code className="block p-3 bg-[var(--color-bg-tertiary)] rounded-lg text-xs font-mono overflow-x-auto my-2" {...props} />
                                                                ),
                                                        }}
                                                    >
                                                        {msg.content}
                                                    </ReactMarkdown>
                                                ) : (
                                                    <p className="whitespace-pre-wrap">{msg.content}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {sending && (
                                    <div className="flex gap-3.5">
                                        <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center shrink-0">
                                            <Bot className="w-4 h-4 text-white" />
                                        </div>
                                        <div className="px-4 py-3 rounded-2xl bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] flex items-center gap-1.5">
                                            <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full animate-bounce" />
                                            <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full animate-bounce [animation-delay:120ms]" />
                                            <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full animate-bounce [animation-delay:240ms]" />
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom Input Bar - Clean height & zero mobile clipping */}
                <div className="border-t border-[var(--color-border-primary)] bg-[var(--color-bg-secondary)] px-4 py-3">
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-end gap-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-primary)] rounded-xl p-2 focus-within:border-[var(--color-primary)] focus-within:ring-2 focus-within:ring-[var(--color-primary-lighter)]">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                placeholder="Ask about roles, skills, or interviews..."
                                className="flex-1 min-h-[44px] max-h-36 py-2.5 px-3 bg-transparent border-none resize-none focus:outline-none text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] leading-5"
                                rows={1}
                            />
                            <Button
                                onClick={() => handleSend()}
                                disabled={!input.trim() || sending}
                                size="sm"
                                className="shrink-0 mb-0.5"
                                aria-label="Send message"
                            >
                                <Send className="w-4 h-4" />
                            </Button>
                        </div>
                        <p className="text-center text-[11px] text-[var(--color-text-tertiary)] mt-2">
                            Career guidance is tailored to your saved profile. Verify role-specific compensation and requirements.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}

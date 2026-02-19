import { useState, useEffect, useRef } from 'react';

// Mock dependencies (Lucide icons)
const User = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
const Bot = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot"><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>;
const Send = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>;

interface Message {
    id: number;
    role: 'user' | 'assistant';
    content: string;
}

export default function AIChatInterface() {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, role: 'assistant', content: "Hello! I'm your AI Mentor. I can help you with React, Go, or System Design. Ask me anything!" }
    ]);
    const [input, setInput] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now(), role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate AI response
        setTimeout(() => {
            const aiMsg: Message = {
                id: Date.now() + 1,
                role: 'assistant',
                content: `That's an interesting question about "${input}". In a distributed system, you'd typically handle this by using message queues like Kafka...`
            };
            setMessages(prev => [...prev, aiMsg]);
        }, 1500);
    };

    return (
        <div className="w-full h-[600px] flex flex-col glass-dark rounded-2xl overflow-hidden border border-gray-700">
            {/* Header */}
            <div className="p-4 border-b border-gray-700 bg-gray-900/50 flex items-center space-x-3">
                <div className="p-2 bg-indigo-500 rounded-lg shadow-lg shadow-indigo-500/20">
                    <Bot />
                </div>
                <div>
                    <h3 className="font-bold text-white">AI Mentor Pro</h3>
                    <p className="text-xs text-gray-400">Always active • 2M Context</p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-700">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
                            <div className={`p-2 rounded-full ${msg.role === 'user' ? 'bg-indigo-600' : 'bg-gray-700'}`}>
                                {msg.role === 'user' ? <User /> : <Bot />}
                            </div>
                            <div className={`p-4 rounded-2xl ${msg.role === 'user'
                                    ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-tr-none'
                                    : 'bg-gray-800 text-gray-100 rounded-tl-none border border-gray-700'
                                } shadow-lg`}>
                                <p className="text-sm leading-relaxed">{msg.content}</p>
                            </div>
                        </div>
                    </div>
                ))}
                {messages[messages.length - 1].role === 'user' && (
                    <div className="flex justify-start">
                        <div className="flex items-center space-x-2 text-gray-500 text-sm ml-12 animate-pulse">
                            <span>Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={scrollRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-gray-900/80 border-t border-gray-700">
                <div className="relative">
                    <input
                        type="text"
                        className="w-full bg-gray-800/50 border border-gray-600 text-white rounded-xl py-4 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder-gray-500"
                        placeholder="Ask a question about your course..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button
                        onClick={handleSend}
                        className="absolute right-2 top-2 p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
                    >
                        <Send />
                    </button>
                </div>
            </div>
        </div>
    );
}

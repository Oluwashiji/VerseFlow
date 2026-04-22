import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
}

const AI_RESPONSES: Record<string, string> = {
  'what is love':
    '1 Corinthians 13:4–8 gives the most complete portrait of love: patient, kind, never envious or boastful. This is agape — the unconditional, selfless love God has for us and calls us to embody toward one another.',
  'who is jesus':
    'Jesus Christ is the Son of God and the fulfillment of Messianic prophecy. He lived sinlessly, died for humanity\'s redemption, and rose on the third day — offering salvation to all who believe (John 3:16). He is both fully divine and fully human.',
  'meaning of life':
    'Ecclesiastes 12:13 distills it beautifully: "Fear God and keep His commandments, for this is the whole duty of mankind." From a biblical lens, our purpose is to know God intimately, reflect His love, and live in covenant relationship with Him.',
  grace:
    'Grace is God\'s unearned favor — receiving what we don\'t deserve. Ephesians 2:8 captures it: "For it is by grace you have been saved, through faith — and this is not from yourselves, it is the gift of God."',
};

export function AIDemo() {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content:
        "Welcome to VerseFlow. I'm your AI scripture guide — ask me anything about the Bible, theology, or biblical history. No question too simple, none too deep.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-fade-in-up');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const query = inputValue.trim();
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const lowerQuery = query.toLowerCase();
      let responseText =
        "That's a meaningful question. The Bible speaks into this with remarkable depth — exploring specific verses, historical context, and cross-testament themes would reveal much. Would you like me to guide you deeper into any particular angle?";

      for (const [key, value] of Object.entries(AI_RESPONSES)) {
        if (lowerQuery.includes(key)) {
          responseText = value;
          break;
        }
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), type: 'ai', content: responseText },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const suggestedQuestions = [
    'What is love according to the Bible?',
    'Who is Jesus Christ?',
    'What is grace?',
  ];

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-violet/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="reveal opacity-0 text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-glow mb-6">
            <Sparkles className="w-4 h-4 text-violet" />
            <span className="text-sm font-medium text-white/70">Live Demo</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Ask the Scriptures Anything
          </h2>
          <p className="text-lg text-white/45 max-w-xl mx-auto">
            Experience how VerseFlow brings the Bible to life with AI-powered insight and contextual depth.
          </p>
        </div>

        {/* Chat Interface */}
        <div className="reveal opacity-0 max-w-2xl mx-auto" style={{ animationDelay: '0.2s' }}>
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Chat Header */}
            <div className="px-6 py-4 border-b border-white/8 flex items-center gap-3 bg-navy-800/50">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-ai-blue to-violet flex items-center justify-center shadow-glow">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-white text-sm">VerseFlow AI</h3>
                <p className="text-xs text-white/40 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Scripture engine online
                </p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-5 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user'
                        ? 'bg-violet/25 border border-violet/30'
                        : 'bg-gradient-to-br from-ai-blue to-violet'
                    }`}
                  >
                    {message.type === 'user' ? (
                      <User className="w-4 h-4 text-violet" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      message.type === 'user'
                        ? 'bg-violet/20 border border-violet/25 text-white rounded-br-md'
                        : 'glass text-white/80 rounded-bl-md'
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ai-blue to-violet flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="glass px-5 py-3.5 rounded-2xl rounded-bl-md flex gap-1.5 items-center">
                    <div className="w-2 h-2 rounded-full bg-ai-blue/70 typing-dot" />
                    <div className="w-2 h-2 rounded-full bg-ai-blue/70 typing-dot" />
                    <div className="w-2 h-2 rounded-full bg-ai-blue/70 typing-dot" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-white/8 flex gap-3 bg-navy-900/40"
            >
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a scripture question..."
                className="flex-1 bg-navy-800/60 border-white/10 text-white placeholder:text-white/30 focus:border-ai-blue/50 focus:ring-0 rounded-xl"
                disabled={isTyping}
              />
              <Button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="bg-gradient-to-r from-ai-blue to-violet hover:opacity-90 text-white px-4 rounded-xl transition-opacity"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>

          {/* Suggestions */}
          <div className="mt-5 flex flex-wrap gap-2 justify-center">
            <span className="text-xs text-white/30 py-2">Try asking:</span>
            {suggestedQuestions.map((question) => (
              <button
                key={question}
                onClick={() => setInputValue(question)}
                className="px-3 py-1.5 text-xs glass rounded-full text-white/55 hover:text-white/90 hover:border-ai-blue/30 transition-all"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

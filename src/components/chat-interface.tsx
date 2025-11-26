import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Music } from 'lucide-react';
import { analyzeMessage, generateResponse } from './nlp-engine';
import { UserProfile } from '../App';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'coach';
  timestamp: Date;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

interface ChatInterfaceProps {
  userProfile: UserProfile;
}

export function ChatInterface({ userProfile }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hello ${userProfile.name}! I'm your personal AI coach. I'm here to support you, motivate you, and help you achieve your goals. How are you feeling today?`,
      sender: 'coach',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Analyze user message using NLP with gender context
    const analysis = analyzeMessage(input);
    
    // Generate appropriate response
    setTimeout(() => {
      const response = generateResponse(input, analysis);
      const coachMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'coach',
        timestamp: new Date(),
        sentiment: analysis.sentiment,
      };
      setMessages((prev) => [...prev, coachMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const openYouTubeMusicMotivation = () => {
    const motivationalPlaylists = [
      'https://music.youtube.com/playlist?list=PLrqnJhqN7RQB-Gd3zUYBBe03lN3k1Kcf3',
      'https://music.youtube.com/playlist?list=PLrqnJhqN7RQD3U_lFN_gLZX3hHqNKwQKD',
      'https://www.youtube.com/watch?v=ZXsQAXx_ao0',
    ];
    window.open(motivationalPlaylists[Math.floor(Math.random() * motivationalPlaylists.length)], '_blank');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#868859] to-[#292F17] px-6 py-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#F1EC0B]" />
          </div>
          <div>
            <h2 className="text-white">AI Coach</h2>
            <p className="text-white/70 text-sm">Always here to motivate you</p>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-3xl px-5 py-3 shadow-md ${
                message.sender === 'user'
                  ? 'bg-[#868859] text-white'
                  : 'bg-card text-card-foreground'
              }`}
            >
              {message.sender === 'coach' && (
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-[#868859]" />
                  <span className="text-[#868859]">AI Coach</span>
                </div>
              )}
              <p className="whitespace-pre-wrap">{message.text}</p>
              {message.sentiment && (
                <div className="mt-2 flex gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    message.sentiment === 'positive' ? 'bg-[#F1EC0B]/20 text-[#3C1B0F]' :
                    message.sentiment === 'negative' ? 'bg-[#7E2625]/20 text-[#7E2625]' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {message.sentiment === 'positive' ? '😊 Positive' : 
                     message.sentiment === 'negative' ? '😔 Needs support' : 
                     '😐 Neutral'}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-card rounded-3xl px-5 py-3 shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#868859]" />
                <span className="text-[#868859]">AI Coach</span>
              </div>
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-[#868859] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-[#868859] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-[#868859] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Music Button */}
      <div className="px-6 pb-4">
        <button
          onClick={openYouTubeMusicMotivation}
          className="w-full bg-gradient-to-r from-[#7E2625] to-[#9B2F2D] text-white rounded-2xl py-3 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
        >
          <Music className="w-5 h-5" />
          <span>Motivate Me With Music</span>
        </button>
      </div>

      {/* Input Area */}
      <div className="px-6 pb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Share your thoughts, goals, or challenges..."
            className="flex-1 px-5 py-4 rounded-2xl border-2 border-border bg-input-background focus:outline-none focus:border-primary transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="px-6 py-4 bg-[#7E2625] text-white rounded-2xl hover:bg-[#6A201F] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 shadow-lg"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
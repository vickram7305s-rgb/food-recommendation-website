import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Bot, X, Send, Sparkles, User, RefreshCw, MessageSquare } from 'lucide-react';

export const MomoChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'momo',
      text: "Hi! I'm Momo, your AI culinary & mood companion. Tell me how you're feeling or ask me anything about food, nutrients, or recipe swaps!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggested_actions: [
        "What should I eat when stressed?",
        "High protein vegetarian ideas?",
        "How does dark chocolate affect mood?"
      ]
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Simulate Momo intelligent AI response
    setTimeout(() => {
      let momoText = "I analyze your mood using multi-dimensional emotional NLP! Tell me more about what flavors you crave.";
      const lower = query.toLowerCase();

      if (lower.includes('stress') || lower.includes('anxious')) {
        momoText = "When feeling stressed or anxious, your cortisol spikes. I recommend foods rich in Magnesium and Tryptophan (like Creamy Pumpkin Soup, Dark Chocolate Avocado Mousse, or warm Oatmeal) to help calm your nervous system naturally.";
      } else if (lower.includes('protein') || lower.includes('workout') || lower.includes('gym')) {
        momoText = "For physical recovery and energy, aim for clean protein sources! Try our Grilled Salmon Quinoa Bowl (36g protein) or Spicy Tofu Stir-Fry (24g protein).";
      } else if (lower.includes('chocolate') || lower.includes('sweet')) {
        momoText = "70%+ Dark Chocolate stimulates endorphins and serotonin release while providing rich antioxidants. Pair it with berries for an instant mood lift without a sugar crash!";
      } else if (lower.includes('tired') || lower.includes('exhausted')) {
        momoText = "To fight fatigue without caffeine jitters, choose complex carbohydrates with B-vitamins, such as Berry Acai Bowls or Avocado Toast with poached eggs.";
      }

      const momoMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'momo',
        text: momoText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggested_actions: ["Analyze my current mood", "Show recipe options"]
      };

      setMessages(prev => [...prev, momoMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-500 to-emerald-400 text-slate-950 flex items-center justify-center shadow-xl shadow-emerald-500/30 hover:scale-110 active:scale-95 transition-transform group"
        title="Chat with Momo AI Companion"
      >
        <Bot className="w-7 h-7 text-slate-950 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-slate-950 flex items-center justify-center text-[9px] font-black text-slate-950">
          AI
        </span>
      </button>

      {/* Chat Window Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] glass-panel rounded-2xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                  Momo AI <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                </h3>
                <span className="text-[10px] text-emerald-400 font-semibold block -mt-0.5">
                  ● Online • Culinary & Mood Assistant
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-emerald-500 text-slate-950 font-medium rounded-tr-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>

                {/* Suggested Actions */}
                {msg.suggested_actions && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.suggested_actions.map((action, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(action)}
                        className="text-[10px] px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 transition-colors"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                )}
                <span className="text-[9px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900 p-2.5 rounded-xl w-fit border border-slate-800">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce delay-100" />
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce delay-200" />
                <span className="text-[10px] text-slate-400">Momo is thinking...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Momo anything..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="p-2 rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </>
  );
};

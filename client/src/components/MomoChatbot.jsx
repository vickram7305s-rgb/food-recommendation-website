import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Utensils, MessageSquare } from 'lucide-react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';
import VoiceInputButton from './VoiceInputButton';

const QUICK_PROMPTS = [
  "What should I eat tonight?",
  "I want something spicy!",
  "I only have 20 minutes.",
  "Suggest something vegetarian.",
  "What can I cook with rice & tomatoes?"
];

export default function MomoChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm your Mood2Food AI Companion 🍲✨ Tell me how you're feeling or what you're craving, and I'll find foods, nearby restaurants, and available tables for you!",
      suggested_foods: []
    }
  ]);

  const QUICK_PROMPTS = [
    "I'm tired and want something spicy under ₹300.",
    "Recommend South Indian comfort food nearby.",
    "Show restaurants with available window tables.",
    "I need a romantic dinner spot."
  ];
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg = { role: 'user', content: query.trim() };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await api.sendChatMessage(query.trim());
      const botMsg = {
        role: 'assistant',
        content: res.data.reply,
        suggested_foods: res.data.suggested_foods || []
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Apologies, I encountered a temporary connection glitch. Please try asking again!',
        suggested_foods: []
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-tr from-brand-500 to-amber-500 text-white shadow-2xl hover:scale-105 transition-transform flex items-center space-x-2 group"
        title="Chat with Momo AI Assistant"
      >
        <div className="relative">
          <Bot className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
        </div>
        <span className="hidden sm:inline text-xs font-black tracking-wide pr-1">Momo AI Assistant</span>
      </button>

      {/* Floating Chat Window Drawer */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-full max-w-sm sm:max-w-md h-[520px] glass-panel rounded-3xl shadow-2xl flex flex-col overflow-hidden border-2 border-brand-200 dark:border-zinc-700 animate-fade-in">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-600 to-amber-500 p-4 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm">Momo — Food Companion</h4>
                <p className="text-[10px] text-amber-100 font-medium">Powered by AI & Real-Time Food Data</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 rounded-lg hover:bg-white/20 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-zinc-50/50 dark:bg-zinc-900/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-brand-500 text-white rounded-br-none shadow-md'
                      : 'bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p>{msg.content}</p>

                  {/* Inline Food Suggestions Cards */}
                  {msg.suggested_foods?.length > 0 && (
                    <div className="mt-3 space-y-2 pt-2 border-t border-zinc-200/60 dark:border-zinc-700">
                      {msg.suggested_foods.map((food) => (
                        <Link
                          key={food.id}
                          to={`/foods/${food.id}`}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center space-x-2.5 p-2 rounded-xl bg-zinc-100 dark:bg-zinc-700/60 hover:bg-brand-50 dark:hover:bg-zinc-700 transition-colors block"
                        >
                          <img src={food.image_url} alt={food.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                          <div className="overflow-hidden">
                            <h5 className="font-bold text-xs truncate text-zinc-900 dark:text-zinc-100">{food.name}</h5>
                            <p className="text-[10px] text-zinc-500 truncate">{food.cuisine} • {food.preparation_time} mins</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center space-x-2 text-xs text-zinc-400 p-2">
                <Sparkles className="w-4 h-4 animate-spin text-brand-500" />
                <span>Momo is thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="px-3 py-2 bg-white dark:bg-zinc-800 border-t border-zinc-200 dark:border-zinc-700 overflow-x-auto flex space-x-1.5 scrollbar-none">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="text-[10px] whitespace-nowrap px-2.5 py-1 rounded-full bg-brand-50 dark:bg-zinc-700 text-brand-700 dark:text-brand-300 hover:bg-brand-100 font-medium"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 bg-white dark:bg-zinc-800 border-t border-zinc-200 dark:border-zinc-700 flex items-center space-x-2"
          >
            <VoiceInputButton onSpeechResult={(transcript) => handleSend(transcript)} />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Momo anything..."
              className="flex-1 p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 rounded-xl bg-brand-500 text-white disabled:opacity-50 hover:bg-brand-600 transition-colors shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}

import React, { useState } from 'react';
import { MessageSquare, Send, User, Zap, HelpCircle } from 'lucide-react';

export default function FoodCompanionPage() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello! I'm your AI Food Companion. I understand your taste DNA, budget limits, mood patterns, and favorite restaurants. How can I help you decide what to eat today?",
      suggestedActions: ["I want something spicy.", "I'm bored of biryani.", "I only have ₹300.", "I'm eating with three friends."]
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/food-brain/companion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query })
      });
      const json = await res.json();
      if (json.success) {
        setMessages(prev => [...prev, {
          sender: 'ai',
          text: json.data.reply,
          suggestedActions: json.data.suggestedActions
        }]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white p-6 rounded-3xl shadow-xl mb-6 flex items-center gap-4">
        <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl font-bold">
          🤖
        </div>
        <div>
          <span className="inline-block px-2.5 py-0.5 bg-white/20 text-xs font-semibold uppercase tracking-wider rounded-full mb-1">AI Food Companion 4.0</span>
          <h1 className="text-2xl font-bold">Conversational Food Assistant</h1>
        </div>
      </div>

      {/* Chat Window */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm flex flex-col h-[520px] overflow-hidden">
        {/* Messages Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white rounded-br-none'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-200 dark:border-slate-700'
              }`}>
                {msg.text}
              </div>

              {/* Suggested Follow-up Chip Actions */}
              {msg.suggestedActions && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {msg.suggestedActions.map((act, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(act)}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:hover:bg-emerald-900 dark:text-emerald-300 font-semibold text-xs rounded-xl border border-emerald-200 dark:border-emerald-800 transition-colors"
                    >
                      {act}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
              AI Companion is evaluating options...
            </div>
          )}
        </div>

        {/* Input Form */}
        <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center gap-3">
          <input
            type="text"
            placeholder="Ask anything... (e.g. 'I want something spicy under ₹300')"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors active:scale-95 disabled:opacity-50"
          >
            <Send className="text-lg" />
          </button>
        </form>
      </div>
    </div>
  );
}

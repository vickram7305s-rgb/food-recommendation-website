import React, { useState, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Volume2, VolumeX, Mic, MicOff } from 'lucide-react';

export default function MiloAICompanion() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'milo',
      text: "Hi! I'm Milo — your AI Food & Voice Assistant 🤖. Tell me how you're feeling or what you want to eat!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [useFemaleVoice, setUseFemaleVoice] = useState(true);

  // Speech Recognition setup
  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your prompt.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      sendMessage(transcript);
    };

    recognition.start();
  };

  // Text-to-Speech synthesis with female voice option
  const speakResponse = (text) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel(); // Stop current speech
    const utterance = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();
    if (useFemaleVoice && voices.length > 0) {
      const femaleVoice = voices.find(v =>
        v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Google UK English Female') || v.name.includes('Samantha') || v.name.includes('Victoria')
      );
      if (femaleVoice) utterance.voice = femaleVoice;
    }

    utterance.rate = 1.0;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = (textToSend) => {
    const userMsg = (textToSend || input).trim();
    if (!userMsg) return;

    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg })
    })
      .then(res => res.json())
      .then(data => {
        setIsTyping(false);
        const reply = data.response || "I found great options for your mood! Try a warm bowl of biryani or noodles near you.";
        setMessages(prev => [...prev, { sender: 'milo', text: reply }]);
        speakResponse(reply);
      })
      .catch(() => {
        setIsTyping(false);
        const errorReply = "I'm having a quick snack break! Try selecting a mood on the homepage.";
        setMessages(prev => [...prev, { sender: 'milo', text: errorReply }]);
      });
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 p-4 rounded-full shadow-2xl shadow-emerald-500/30 flex items-center gap-3 transition-all hover:scale-105 group font-extrabold"
        >
          <Bot size={28} className="group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline text-sm">Ask Milo Voice AI</span>
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl w-80 sm:w-96 overflow-hidden flex flex-col h-[520px]">
          {/* MILO HEADER */}
          <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                <Bot size={22} />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                  Milo Voice AI <Sparkles size={14} className="text-emerald-400" />
                </h4>
                <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">Voice & Mood Assistant</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`p-1.5 rounded-lg text-xs font-semibold ${
                  voiceEnabled ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-500 hover:text-white'
                }`}
                title="Toggle Voice Output"
              >
                {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-all"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* CHAT MESSAGES */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-3.5 ${
                    msg.sender === 'user'
                      ? 'bg-emerald-500 text-slate-950 font-semibold'
                      : 'bg-slate-800 text-slate-200 border border-slate-700/60'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-800 text-emerald-400 border border-slate-700/60 rounded-2xl px-4 py-2.5 text-xs animate-pulse">
                  Milo is thinking...
                </div>
              </div>
            )}
          </div>

          {/* INPUT FORM */}
          <form onSubmit={handleSend} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`p-2.5 rounded-full transition-all shrink-0 font-bold ${
                isListening ? 'bg-red-500 text-white animate-ping' : 'bg-slate-800 text-emerald-400 hover:bg-slate-700'
              }`}
              title="Voice Input (Speak)"
            >
              {isListening ? <MicOff size={16} /> : <Mic size={16} />}
            </button>

            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={isListening ? "Listening..." : "Speak or type your craving..."}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            />

            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 p-2.5 rounded-full transition-all shrink-0 font-bold"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

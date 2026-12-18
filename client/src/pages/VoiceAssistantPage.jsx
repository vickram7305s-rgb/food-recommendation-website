import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, Sparkles, Languages, ShoppingBag, ArrowRight, CheckCircle2, MessageSquare, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function VoiceAssistantPage() {
  const { addToCart } = useCart();

  const [isListening, setIsListening] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [transcript, setTranscript] = useState('');
  const [aiSpeechResponse, setAiSpeechResponse] = useState('Hello! I am Milo, your AI voice dining companion. Tap the microphone and speak your mood or food craving!');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [recommendedVoiceFoods, setRecommendedVoiceFoods] = useState([
    {
      id: 'v1',
      name: 'Cozy Truffle Mushroom Soup & Garlic Toast',
      price: 280,
      calories: 380,
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
      reason: 'Perfect warm comfort dish for your relaxed mood requirement.'
    },
    {
      id: 'v2',
      name: 'Spicy Dragon Paneer Kathi Roll',
      price: 220,
      calories: 520,
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
      reason: 'High energy spicy craving pick.'
    }
  ]);

  // Speech Recognition setup
  const handleToggleListen = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setTranscript('Listening for your voice input...');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = selectedLanguage;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        setTranscript(spokenText);
        setIsListening(false);
        processVoiceInput(spokenText);
      };

      recognition.onerror = (err) => {
        console.warn('Speech recognition error:', err);
        setIsListening(false);
        simulateVoiceProcessing("I am feeling stressed, recommend a hot pizza or soup!");
      };

      recognition.start();
    } else {
      // Simulation fallback for browsers without Web Speech API
      setTimeout(() => {
        const samplePhrases = [
          "I am feeling tired after work, suggest a hot cheesy pasta under $20",
          "Want a healthy high protein salad with iced green tea",
          "Feeling energetic, give me spicy dragon rolls and boba tea!"
        ];
        const randomPhrase = samplePhrases[Math.floor(Math.random() * samplePhrases.length)];
        setTranscript(randomPhrase);
        setIsListening(false);
        processVoiceInput(randomPhrase);
      }, 2500);
    }
  };

  const processVoiceInput = (text) => {
    simulateVoiceProcessing(text);
  };

  const simulateVoiceProcessing = (text) => {
    const isSpicy = text.toLowerCase().includes('spicy') || text.toLowerCase().includes('roll');
    const isSoup = text.toLowerCase().includes('soup') || text.toLowerCase().includes('tired') || text.toLowerCase().includes('stressed');

    const reply = `I heard: "${text}". Based on your voice energy, I recommend our ${isSoup ? 'Cozy Truffle Soup' : 'Spicy Dragon Kathi Roll'}! I can add this directly to your cart now.`;
    setAiSpeechResponse(reply);
    speakText(reply);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = selectedLanguage;
      utterance.rate = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider">
          <Mic className="w-4 h-4" />
          <span>Multilingual Hands-Free Ordering</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          AI Voice Dining Assistant
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Speak your mood, dietary craving, or budget naturally. Milo AI listens, converses, and builds your meal order in real time.
        </p>
      </div>

      {/* Language Selector Bar */}
      <div className="glass-panel p-4 rounded-3xl flex flex-wrap items-center justify-between gap-4 max-w-3xl mx-auto border border-orange-500/20">
        <div className="flex items-center space-x-2 text-xs font-bold text-zinc-700 dark:text-zinc-300">
          <Languages className="w-4 h-4 text-orange-500" />
          <span>Voice Language:</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { code: 'en-US', label: 'English 🇺🇸' },
            { code: 'hi-IN', label: 'Hindi 🇮🇳' },
            { code: 'es-ES', label: 'Spanish 🇪🇸' },
            { code: 'fr-FR', label: 'French 🇫🇷' },
            { code: 'ta-IN', label: 'Tamil 🇮🇳' }
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedLanguage === lang.code
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Microphone Pulsing Box */}
      <div className="glass-card p-8 sm:p-12 rounded-3xl text-center space-y-8 max-w-3xl mx-auto border border-orange-500/30 shadow-2xl relative overflow-hidden">
        
        <div className="relative inline-block">
          {isListening && (
            <div className="absolute inset-0 rounded-full bg-orange-500/30 animate-ping" />
          )}
          <button
            onClick={handleToggleListen}
            className={`relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
              isListening
                ? 'bg-gradient-to-tr from-rose-500 to-red-600 text-white scale-110 shadow-rose-500/50'
                : 'bg-gradient-to-tr from-orange-500 via-amber-500 to-rose-500 text-white hover:scale-105 shadow-orange-500/40'
            }`}
          >
            {isListening ? (
              <MicOff className="w-12 h-12 animate-pulse" />
            ) : (
              <Mic className="w-12 h-12" />
            )}
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
            {isListening ? '🎙️ Listening... Speak Now!' : 'Tap Microphone To Speak'}
          </p>
          <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            {transcript ? `"${transcript}"` : 'e.g. "I had a stressful day, get me a warm soup under $15"'}
          </p>
        </div>

        {/* AI Audio Response Card */}
        <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-left space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-black uppercase text-zinc-900 dark:text-white tracking-wider">Milo AI Voice Response</span>
            </div>
            <button
              onClick={() => speakText(aiSpeechResponse)}
              className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 hover:bg-orange-500/20"
              title="Replay Audio"
            >
              <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-bounce text-orange-500' : ''}`} />
            </button>
          </div>
          <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
            {aiSpeechResponse}
          </p>
        </div>

      </div>

      {/* Voice Recommended Dishes */}
      <div className="space-y-6 max-w-4xl mx-auto">
        <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
          <Sparkles className="w-6 h-6 text-amber-500" />
          <span>Voice-Matched Food Suggestions</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {recommendedVoiceFoods.map((food) => (
            <div key={food.id} className="glass-card rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
              <div className="relative h-44 rounded-2xl overflow-hidden">
                <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-mono font-bold">
                  ₹{food.price}
                </span>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base text-zinc-900 dark:text-white">{food.name}</h4>
                <p className="text-xs text-orange-600 dark:text-orange-400 font-semibold">{food.reason}</p>
              </div>
              <button
                onClick={() => {
                  addToCart({ id: food.id, name: food.name, price: food.price, image: food.image, quantity: 1 });
                  alert(`Added ${food.name} to cart via voice command! 🛒`);
                }}
                className="w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-orange-500/25"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart via Voice</span>
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

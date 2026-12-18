import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

export default function VoiceInputButton({ onSpeechResult }) {
  const [isListening, setIsListening] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
    }
  }, []);

  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in your browser. Please type your mood text.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        if (onSpeechResult && transcript) {
          onSpeechResult(transcript);
        }
      };

      recognition.onerror = (err) => {
        console.error('Speech error:', err);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error('Speech recognition failed to start:', err);
      setIsListening(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleListening}
      className={`p-3 rounded-2xl flex items-center space-x-2 text-xs font-bold transition-all shadow-md ${
        isListening
          ? 'bg-red-500 text-white animate-pulse shadow-red-500/40'
          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-brand-100 dark:hover:bg-zinc-700'
      }`}
      title={supported ? 'Click to speak your mood' : 'Speech input not supported'}
    >
      {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-brand-500" />}
      <span>{isListening ? 'Listening...' : 'Voice Input'}</span>
    </button>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, X, ArrowRight, Compass, RefreshCw, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MoodVoiceAssistant({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [speaking, setSpeaking] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [error, setError] = useState(null);

  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Check browser SpeechRecognition support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      recognition.onresult = (event) => {
        const current = event.resultIndex;
        const text = event.results[current][0].transcript;
        setTranscript(text);
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setError('Microphone access was denied. You can type your prompt below.');
        } else {
          setError(`Speech recognition error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setError('Speech recognition is not natively supported in this browser. Please type your mood text.');
    }

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isOpen]);

  const speakText = (text) => {
    if (!audioEnabled || !window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.05;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    setTranscript('');
    setResult(null);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error(e);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }
  };

  const handleAnalyzeMood = async (textToAnalyze) => {
    const query = textToAnalyze || transcript;
    if (!query || query.trim().length === 0) {
      setError('Please speak or type a sentence describing your mood or cravings.');
      return;
    }

    setAnalyzing(true);
    setError(null);
    stopListening();

    try {
      const res = await fetch('/api/mood/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw_input: query })
      });

      const data = await res.json();
      if (data.success) {
        setResult(data.data);

        const moodName = data.data.mood_analysis.detected_mood;
        const recCount = data.data.recommendations?.length || 0;
        const speechOutput = `I analyzed your prompt and detected a ${moodName} mood. I found ${recCount} tailored food matches for you!`;

        speakText(speechOutput);
      } else {
        setError(data.message || 'Failed to analyze mood speech.');
      }
    } catch (err) {
      console.error('Error analyzing voice mood:', err);
      setError('Network error while analyzing mood voice input.');
    } finally {
      setAnalyzing(false);
    }
  };

  if (!isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-lg animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 flex flex-col bg-zinc-950 text-white max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 flex justify-between items-center shadow-md">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-white/20 text-white shadow font-black">
              <Sparkles className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">MoodVoice AI Assistant 🎙️</h2>
              <p className="text-xs opacity-90">Speak your mood or food cravings with AI voice recognition</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                setAudioEnabled(!audioEnabled);
                if (speaking) window.speechSynthesis.cancel();
              }}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition text-white"
              title={audioEnabled ? 'Mute AI Voice' : 'Unmute AI Voice'}
            >
              {audioEnabled ? <Volume2 className="w-5 h-5 text-amber-300" /> : <VolumeX className="w-5 h-5 text-zinc-400" />}
            </button>
            <button
              onClick={() => {
                if (window.speechSynthesis) window.speechSynthesis.cancel();
                onClose();
              }}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">

          {/* Voice Wave Visualizer Button */}
          <div className="text-center py-6 space-y-4">
            <div className="relative inline-block">
              {isListening && (
                <>
                  <span className="absolute -inset-4 rounded-full bg-orange-500/30 animate-ping" />
                  <span className="absolute -inset-8 rounded-full bg-amber-500/20 animate-pulse" />
                </>
              )}
              <button
                onClick={isListening ? stopListening : startListening}
                className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all transform shadow-2xl ${
                  isListening
                    ? 'bg-rose-500 text-white scale-110 shadow-rose-500/50'
                    : 'bg-gradient-to-tr from-orange-500 via-amber-500 to-rose-500 text-white hover:scale-105 shadow-orange-500/40'
                }`}
              >
                {isListening ? <MicOff className="w-10 h-10 animate-bounce" /> : <Mic className="w-10 h-10" />}
              </button>
            </div>

            <div>
              <p className="text-sm font-black uppercase tracking-wider text-amber-400">
                {isListening ? '🎙️ Listening... Speak your mood now' : 'Tap Mic & Say How You Feel'}
              </p>
              <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
                Example: "I had a stressful long day and need hot spicy comfort food under ₹300!"
              </p>
            </div>
          </div>

          {/* Transcript Display Box */}
          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
            <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400">
              Live Speech Transcript / Manual Prompt
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Speak using microphone or type your mood here..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-700 text-sm font-bold text-white focus:ring-2 focus:ring-orange-500"
              />
              <button
                disabled={analyzing || !transcript.trim()}
                onClick={() => handleAnalyzeMood(transcript)}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-xs shadow hover:opacity-90 shrink-0 disabled:opacity-50"
              >
                {analyzing ? 'Analyzing...' : 'Analyze'}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-900 text-red-400 text-xs font-semibold">
              ⚠️ {error}
            </div>
          )}

          {/* AI Analysis & Recommendations Result */}
          {result && (
            <div className="space-y-4 animate-fadeIn pt-4 border-t border-zinc-800">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 border border-amber-500/30 flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">Detected Mood</span>
                  <h3 className="text-2xl font-black text-white capitalize mt-0.5">
                    {result.mood_analysis.detected_mood} ✨
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1">{result.mood_analysis.explanation}</p>
                </div>
                {speaking && (
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold animate-pulse flex items-center space-x-1">
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Speaking</span>
                  </span>
                )}
              </div>

              {/* Matched Dishes List */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-zinc-400">
                  Top Recommended Food Matches ({result.recommendations?.length || 0})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.recommendations?.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-orange-500 transition-all flex items-center space-x-3 group cursor-pointer"
                      onClick={() => {
                        onClose();
                        navigate(`/food/${item.id}`);
                      }}
                    >
                      <img src={item.image_url} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-black text-white line-clamp-1 group-hover:text-orange-400">
                          {item.name}
                        </h5>
                        <p className="text-[11px] text-zinc-400">{item.cuisine} • ⭐ {item.rating}</p>
                        <span className="text-xs font-black text-amber-400 mt-1 block">
                          Match: {Math.round(item.match_score || 95)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}

import React, { useState, useEffect } from 'react';
import { TrendingUp, ThumbsUp, ThumbsDown, RotateCw, Zap, Clock, CloudRain } from 'lucide-react';

export default function CravingCenterPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedbackState, setFeedbackState] = useState(null);

  const fetchCravingData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/craving-center');
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCravingData();
  }, []);

  const sendFeedback = async (status) => {
    setFeedbackState(status);
    try {
      await fetch('/api/food-brain/craving-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedbackStatus: status })
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
          <Zap className="w-3.5 h-3.5" /> Smart Craving Prediction 2.0
        </span>
        <h1 className="text-3xl md:text-4xl font-black mb-2">Craving Intelligence Center</h1>
        <p className="text-rose-100 text-sm md:text-base">
          Anticipates your food desires using weather, time of day, day of week, and historical mood-food patterns.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <RotateCw className="animate-spin text-4xl text-rose-600 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">Analyzing food habit patterns & local weather context...</p>
        </div>
      ) : data ? (
        <div className="space-y-8">
          {/* Main Prediction Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Primary Craving Prediction</span>
              <span className="px-3 py-1 bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold text-xs rounded-full">
                {data.prediction.confidence}% Confidence Estimate
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <span className="text-xs text-slate-500 font-semibold uppercase">Predicted Craving</span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1 mb-2">{data.prediction.predictedDish}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl mb-4">
                  💡 {data.prediction.reason}
                </p>

                {/* Feedback Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => sendFeedback('loved')}
                    className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${
                      feedbackState === 'loved' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-emerald-50'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> 👍 Spot On!
                  </button>
                  <button
                    onClick={() => sendFeedback('incorrect')}
                    className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${
                      feedbackState === 'incorrect' ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-rose-50'
                    }`}
                  >
                    <ThumbsDown className="w-3.5 h-3.5" /> 👎 Incorrect
                  </button>
                  <button
                    onClick={() => sendFeedback('different')}
                    className="py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 font-bold text-xs rounded-xl text-slate-700 dark:text-slate-300"
                  >
                    🔄 Different Craving
                  </button>
                </div>
              </div>

              {/* Quick Options */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Alternative Craving Choices</h3>
                <div className="space-y-2">
                  {data.prediction.quickOptions.map((opt, i) => (
                    <div key={i} className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs font-semibold">
                      <span>{opt}</span>
                      <button className="text-rose-600 font-bold hover:underline">Explore</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Craving Patterns */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="text-rose-600 w-4 h-4" /> Inferred Craving Patterns
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.patterns.map((pat, idx) => (
                <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  {pat}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

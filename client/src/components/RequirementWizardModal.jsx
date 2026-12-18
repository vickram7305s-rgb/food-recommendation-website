import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STEPS = [
  { id: 'mood', title: '1. How are you feeling today?' },
  { id: 'craving', title: '2. What flavor or cuisine are you craving?' },
  { id: 'budget', title: '3. What is your target budget?' },
  { id: 'distance', title: '4. How far are you willing to travel?' },
  { id: 'context', title: '5. Who are you dining with?' },
  { id: 'diet', title: '6. Any dietary preference or restrictions?' }
];

export default function RequirementWizardModal({ isOpen, onClose }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    mood: 'happy',
    craving: 'South Indian',
    budget: 400,
    distance: 5,
    context: 'Solo',
    diet: 'no_preference'
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/wizard/wizard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setLoading(false);
      onClose();
      navigate('/recommendations', { state: { wizardResults: data } });
    } catch (e) {
      setLoading(false);
      onClose();
      navigate('/recommendations');
    }
  };

  const modalContent = (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-2xl relative text-slate-800 dark:text-white"
        >
          {/* Header */}
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-500" />
              <h3 className="font-black text-lg">AI Dining Wizard</h3>
            </div>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full my-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-brand-500 to-amber-500 h-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
            />
          </div>

          {/* Question Title */}
          <h4 className="text-xl font-extrabold text-slate-900 dark:text-white mb-6">
            {STEPS[currentStep].title}
          </h4>

          {/* Step 0: Mood */}
          {currentStep === 0 && (
            <div className="grid grid-cols-3 gap-3">
              {['😊 Happy', '😢 Sad', '😴 Tired', '😡 Stressed', '❤️ Romantic', '🔥 Excited', '🧘 Relaxed', '🤩 Adventurous', '🤒 Unwell'].map(m => (
                <button
                  key={m}
                  onClick={() => setFormData({ ...formData, mood: m.split(' ')[1].toLowerCase() })}
                  className={`p-4 rounded-2xl border font-bold text-sm text-center transition ${
                    formData.mood === m.split(' ')[1].toLowerCase()
                      ? 'bg-brand-500 text-white border-brand-500 shadow-lg'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          )}

          {/* Step 1: Craving */}
          {currentStep === 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {['South Indian', 'North Indian', 'Chinese', 'Italian', 'Mexican', 'Fast Food', 'Biryani', 'Desserts', 'Healthy'].map(c => (
                <button
                  key={c}
                  onClick={() => setFormData({ ...formData, craving: c })}
                  className={`p-4 rounded-2xl border font-bold text-sm text-center transition ${
                    formData.craving === c
                      ? 'bg-brand-500 text-white border-brand-500 shadow-lg'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* Step 2: Budget */}
          {currentStep === 2 && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: '₹100–₹200', val: 200 },
                { label: '₹200–₹400', val: 400 },
                { label: '₹400–₹700', val: 700 },
                { label: '₹700+', val: 1200 }
              ].map(b => (
                <button
                  key={b.label}
                  onClick={() => setFormData({ ...formData, budget: b.val })}
                  className={`p-4 rounded-2xl border font-bold text-sm text-center transition ${
                    formData.budget === b.val
                      ? 'bg-brand-500 text-white border-brand-500 shadow-lg'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          )}

          {/* Step 3: Distance */}
          {currentStep === 3 && (
            <div className="grid grid-cols-3 gap-3">
              {[1, 3, 5, 10, 15, 25].map(d => (
                <button
                  key={d}
                  onClick={() => setFormData({ ...formData, distance: d })}
                  className={`p-4 rounded-2xl border font-bold text-sm text-center transition ${
                    formData.distance === d
                      ? 'bg-brand-500 text-white border-brand-500 shadow-lg'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Within {d} km
                </button>
              ))}
            </div>
          )}

          {/* Step 4: Context */}
          {currentStep === 4 && (
            <div className="grid grid-cols-2 gap-3">
              {['Solo', 'Couple Date', 'Friends Hang', 'Family Dinner'].map(c => (
                <button
                  key={c}
                  onClick={() => setFormData({ ...formData, context: c })}
                  className={`p-4 rounded-2xl border font-bold text-sm text-center transition ${
                    formData.context === c
                      ? 'bg-brand-500 text-white border-brand-500 shadow-lg'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* Step 5: Diet */}
          {currentStep === 5 && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'no_preference', label: 'No Preference' },
                { id: 'vegetarian', label: 'Pure Veg' },
                { id: 'vegan', label: 'Vegan' },
                { id: 'non_vegetarian', label: 'Non-Veg' }
              ].map(d => (
                <button
                  key={d.id}
                  onClick={() => setFormData({ ...formData, diet: d.id })}
                  className={`p-4 rounded-2xl border font-bold text-sm text-center transition ${
                    formData.diet === d.id
                      ? 'bg-brand-500 text-white border-brand-500 shadow-lg'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between items-center pt-8">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="px-4 py-2 text-xs font-bold text-slate-400 disabled:opacity-30 hover:text-white flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <button
              onClick={handleNext}
              disabled={loading}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-500 to-amber-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-brand-500/25 hover:scale-105 transition"
            >
              {loading ? 'Finding Food...' : currentStep === STEPS.length - 1 ? 'Find Recommendations 🎉' : <>Next <ArrowRight className="w-4 h-4" /></>}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}

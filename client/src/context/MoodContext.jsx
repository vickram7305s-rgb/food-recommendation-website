import React, { createContext, useContext, useState } from 'react';
import { api } from '../services/api';

const MoodContext = createContext();

export function MoodProvider({ children }) {
  const [currentInput, setCurrentInput] = useState('');
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const processMood = async (inputText, overridePreferences = null) => {
    setAnalyzing(true);
    setError(null);
    try {
      setCurrentInput(inputText);
      
      // Step 1: Run NLP Mood Analysis
      const analysisRes = await api.analyzeMood(inputText);
      const analysisData = analysisRes.data;
      setCurrentAnalysis(analysisData);

      // Step 2: Run Recommendation Engine
      const recRes = await api.getRecommendations(analysisData.id, overridePreferences);
      setRecommendations(recRes.data.recommendations || []);

      setAnalyzing(false);
      return { analysis: analysisData, recommendations: recRes.data.recommendations };
    } catch (err) {
      console.error('Mood processing error:', err);
      setError(err.message || 'Unable to process mood analysis');
      setAnalyzing(false);
      throw err;
    }
  };

  const clearMoodState = () => {
    setCurrentInput('');
    setCurrentAnalysis(null);
    setRecommendations([]);
    setError(null);
  };

  return (
    <MoodContext.Provider value={{
      currentInput,
      currentAnalysis,
      recommendations,
      analyzing,
      error,
      processMood,
      clearMoodState
    }}>
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  return useContext(MoodContext);
}

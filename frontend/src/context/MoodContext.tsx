import React, { createContext, useContext, useState } from 'react';
import { MoodAnalysis, RecommendationResponse } from '../types';
import { recommendationApi } from '../services/api';

interface MoodContextType {
  currentInput: string;
  setCurrentInput: (val: string) => void;
  moodIntensity: number;
  setMoodIntensity: (val: number) => void;
  isAnalyzing: boolean;
  activeRecommendation: RecommendationResponse | null;
  analyzeAndFetchRecommendations: (input: string, intensity?: number) => Promise<RecommendationResponse | null>;
  clearMoodState: () => void;
}

const MoodContext = createContext<MoodContextType | undefined>(undefined);

export const MoodProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentInput, setCurrentInput] = useState<string>('I had a stressful day and I want something warm and comforting.');
  const [moodIntensity, setMoodIntensity] = useState<number>(75);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [activeRecommendation, setActiveRecommendation] = useState<RecommendationResponse | null>(null);

  const analyzeAndFetchRecommendations = async (input: string, intensity: number = moodIntensity) => {
    setIsAnalyzing(true);
    setCurrentInput(input);
    try {
      const res = await recommendationApi.getRecommendations(input, 6);
      if (res && res.mood_analysis) {
        res.mood_analysis.mood_intensity = intensity;
      }
      setActiveRecommendation(res);
      setIsAnalyzing(false);
      return res;
    } catch (err) {
      console.error('Failed to analyze mood and fetch recommendations:', err);
      setIsAnalyzing(false);
      return null;
    }
  };

  const clearMoodState = () => {
    setCurrentInput('');
    setActiveRecommendation(null);
  };

  return (
    <MoodContext.Provider
      value={{
        currentInput,
        setCurrentInput,
        moodIntensity,
        setMoodIntensity,
        isAnalyzing,
        activeRecommendation,
        analyzeAndFetchRecommendations,
        clearMoodState
      }}
    >
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = () => {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error('useMood must be used within a MoodProvider');
  }
  return context;
};

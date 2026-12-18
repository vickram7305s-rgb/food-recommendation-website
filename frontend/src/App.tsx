import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { MoodProvider } from './context/MoodContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MomoChatbot } from './components/MomoChatbot';

import { Home } from './pages/Home';
import { AnalyzeMood } from './pages/AnalyzeMood';
import { Recommendations } from './pages/Recommendations';
import { PantryPage } from './pages/PantryPage';
import { MealPlannerPage } from './pages/MealPlannerPage';
import { MoodJourney } from './pages/MoodJourney';
import { SearchFoods } from './pages/SearchFoods';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { PrivacyCenterPage } from './pages/PrivacyCenterPage';
import { AILabPage } from './pages/AILabPage';
import { AboutProjectPage } from './pages/AboutProjectPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MoodProvider>
          <Router>
            <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-emerald-500/30 selection:text-emerald-200">
              <div>
                <Navbar />
                <main className="pt-6">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/analyze" element={<AnalyzeMood />} />
                    <Route path="/recommendations" element={<Recommendations />} />
                    <Route path="/pantry" element={<PantryPage />} />
                    <Route path="/planner" element={<MealPlannerPage />} />
                    <Route path="/journey" element={<MoodJourney />} />
                    <Route path="/search" element={<SearchFoods />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/privacy" element={<PrivacyCenterPage />} />
                    <Route path="/ai-lab" element={<AILabPage />} />
                    <Route path="/about" element={<AboutProjectPage />} />
                  </Routes>
                </main>
              </div>
              <Footer />
              <MomoChatbot />
            </div>
          </Router>
        </MoodProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;

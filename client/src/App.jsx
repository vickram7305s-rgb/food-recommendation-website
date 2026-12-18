import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { MoodProvider } from './context/MoodContext';
import { CartProvider } from './context/CartContext';
import { LocationProvider } from './context/LocationContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MomoChatbot from './components/MomoChatbot';
import CartDrawer from './components/CartDrawer';
import BottomNav from './components/BottomNav';
import DiningAmbiancePlayer from './components/DiningAmbiancePlayer';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AnalyzeMood from './pages/AnalyzeMood';
import Recommendations from './pages/Recommendations';
import FoodDetails from './pages/FoodDetails';
import SearchFoods from './pages/SearchFoods';
import Profile from './pages/Profile';
import MoodJourney from './pages/MoodJourney';
import PantryLeftoverPage from './pages/PantryLeftoverPage';
import MealPlannerPage from './pages/MealPlannerPage';
import PrivacyCenterPage from './pages/PrivacyCenterPage';
import CollectionsPage from './pages/CollectionsPage';
import AILabPage from './pages/AILabPage';
import AboutProjectPage from './pages/AboutProjectPage';
import AdminDashboard from './pages/AdminDashboard';
import RestaurantsPage from './pages/RestaurantsPage';
import RestaurantDetails from './pages/RestaurantDetails';
import MyBookings from './pages/MyBookings';
import OrderTrackingPage from './pages/OrderTrackingPage';
import DiningPlannerPage from './pages/DiningPlannerPage';
import SocialDiningPage from './pages/SocialDiningPage';
import FoodComparisonPage from './pages/FoodComparisonPage';
import RestaurantOwnerDashboard from './pages/RestaurantOwnerDashboard';
import DeliveryPartnerDashboard from './pages/DeliveryPartnerDashboard';
import FoodDNAPage from './pages/FoodDNAPage';
import FoodSwipePage from './pages/FoodSwipePage';
import ZeroDecisionPage from './pages/ZeroDecisionPage';
import FoodJournalPage from './pages/FoodJournalPage';
import SocialFeedPage from './pages/SocialFeedPage';
import EmergencyFoodPage from './pages/EmergencyFoodPage';
import MiloAICompanion from './components/MiloAICompanion';
import RecipeGeneratorPage from './pages/RecipeGeneratorPage';
import GroupOrderSplitterPage from './pages/GroupOrderSplitterPage';
import HealthTrackerPage from './pages/HealthTrackerPage';
import VoiceAssistantPage from './pages/VoiceAssistantPage';
import LiveWaitlistPage from './pages/LiveWaitlistPage';
import LoyaltyRewardsPage from './pages/LoyaltyRewardsPage';
import CateringPlannerPage from './pages/CateringPlannerPage';
import ARDiningPage from './pages/ARDiningPage';
import AllergenScannerPage from './pages/AllergenScannerPage';
import LiveKitchenCamPage from './pages/LiveKitchenCamPage';
import MealSubscriptionPage from './pages/MealSubscriptionPage';
import RoutePlannerPage from './pages/RoutePlannerPage';
import FoodBattleArenaPage from './pages/FoodBattleArenaPage';
import MysteryBoxPage from './pages/MysteryBoxPage';
import CocktailPairingPage from './pages/CocktailPairingPage';
import FoodieBadgesPage from './pages/FoodieBadgesPage';
import HiddenGemsPage from './pages/HiddenGemsPage';
import GroupDiningPage from './pages/GroupDiningPage';
import AIMoodVisionPage from './pages/AIMoodVisionPage';
import FoodAuctionPage from './pages/FoodAuctionPage';
import AmbianceSoundscapePage from './pages/AmbianceSoundscapePage';
import MoodJourneyPage from './pages/MoodJourneyPage';
import AIMemoryPage from './pages/AIMemoryPage';
import AIMealBuilderPage from './pages/AIMealBuilderPage';
import FoodEventsPage from './pages/FoodEventsPage';
import PrivacySettingsPage from './pages/PrivacySettingsPage';
import SafetyCenterPage from './pages/SafetyCenterPage';
import DailyFoodPlanPage from './pages/DailyFoodPlanPage';
import WeeklyFoodPlanPage from './pages/WeeklyFoodPlanPage';
import CravingCenterPage from './pages/CravingCenterPage';
import FoodCompanionPage from './pages/FoodCompanionPage';
import RestaurantIntelligencePage from './pages/RestaurantIntelligencePage';
import CompareRestaurantsPage from './pages/CompareRestaurantsPage';
import MenuAIPage from './pages/MenuAIPage';
import FoodScannerPage from './pages/FoodScannerPage';
import ReceiptScannerPage from './pages/ReceiptScannerPage';
import FoodTimelinePage from './pages/FoodTimelinePage';
import FoodProfilePage from './pages/FoodProfilePage';
import DiscoverFoodPage from './pages/DiscoverFoodPage';
import SurpriseMePage from './pages/SurpriseMePage';
import SplitBillPage from './pages/SplitBillPage';
import OccasionPlannerPage from './pages/OccasionPlannerPage';
import FoodTripPlannerPage from './pages/FoodTripPlannerPage';
import SmartGroceryPage from './pages/SmartGroceryPage';
import LeftoverAIPage from './pages/LeftoverAIPage';
import CookModePage from './pages/CookModePage';
import FoodBudgetPage from './pages/FoodBudgetPage';
import FoodAnalyticsPage from './pages/FoodAnalyticsPage';
import FoodAchievementsPage from './pages/FoodAchievementsPage';
import DiningModePage from './pages/DiningModePage';
import AICommandCenterPage from './pages/AICommandCenterPage';
import AdminAIDashboard from './pages/AdminAIDashboard';

import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MoodProvider>
          <CartProvider>
            <LocationProvider>
              <Router>
                <div className="min-h-screen flex flex-col justify-between selection:bg-brand-500 selection:text-white relative pb-16 md:pb-0">
                  <div>
                    <Navbar />
                    <main>
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/analyze-mood" element={<AnalyzeMood />} />
                        <Route path="/recommendations" element={<Recommendations />} />
                        <Route path="/restaurants" element={<RestaurantsPage />} />
                        <Route path="/restaurants/:id" element={<RestaurantDetails />} />
                        <Route path="/my-bookings" element={<MyBookings />} />
                        <Route path="/order-tracking/:id" element={<OrderTrackingPage />} />
                        <Route path="/dining-planner" element={<DiningPlannerPage />} />
                        <Route path="/social-dining" element={<SocialDiningPage />} />
                        <Route path="/food-comparison" element={<FoodComparisonPage />} />
                        <Route path="/owner-dashboard" element={<RestaurantOwnerDashboard />} />
                        <Route path="/delivery-dashboard" element={<DeliveryPartnerDashboard />} />
                        <Route path="/food-dna" element={<FoodDNAPage />} />
                        <Route path="/food-swipe" element={<FoodSwipePage />} />
                        <Route path="/zero-decision" element={<ZeroDecisionPage />} />
                        <Route path="/food-journal" element={<FoodJournalPage />} />
                        <Route path="/social-feed" element={<SocialFeedPage />} />
                        <Route path="/emergency-food" element={<EmergencyFoodPage />} />
                        <Route path="/foods" element={<SearchFoods />} />
                        <Route path="/foods/:id" element={<FoodDetails />} />
                        <Route path="/pantry" element={<PantryLeftoverPage />} />
                        <Route path="/recipes" element={<RecipeGeneratorPage />} />
                        <Route path="/group-order" element={<GroupOrderSplitterPage />} />
                        <Route path="/group-dining" element={<GroupDiningPage />} />
                        <Route path="/health-tracker" element={<HealthTrackerPage />} />
                        <Route path="/voice-assistant" element={<VoiceAssistantPage />} />
                        <Route path="/waitlist" element={<LiveWaitlistPage />} />
                        <Route path="/loyalty-rewards" element={<LoyaltyRewardsPage />} />
                        <Route path="/catering" element={<CateringPlannerPage />} />
                        <Route path="/ar-dining" element={<ARDiningPage />} />
                        <Route path="/allergen-scanner" element={<AllergenScannerPage />} />
                        <Route path="/kitchen-live" element={<LiveKitchenCamPage />} />
                        <Route path="/meal-subscription" element={<MealSubscriptionPage />} />
                        <Route path="/route-planner" element={<RoutePlannerPage />} />
                        <Route path="/food-battle" element={<FoodBattleArenaPage />} />
                        <Route path="/mystery-box" element={<MysteryBoxPage />} />
                        <Route path="/beverage-pairing" element={<CocktailPairingPage />} />
                        <Route path="/foodie-badges" element={<FoodieBadgesPage />} />
                        <Route path="/hidden-gems" element={<HiddenGemsPage />} />
                        <Route path="/meal-planner" element={<MealPlannerPage />} />
                        <Route path="/privacy-center" element={<PrivacyCenterPage />} />
                        <Route path="/collections" element={<CollectionsPage />} />
                        <Route path="/ai-lab" element={<AILabPage />} />
                        <Route path="/mood-vision" element={<AIMoodVisionPage />} />
                        <Route path="/food-auction" element={<FoodAuctionPage />} />
                        <Route path="/ambiance-soundscapes" element={<AmbianceSoundscapePage />} />
                        <Route path="/mood-journey" element={<MoodJourneyPage />} />
                        <Route path="/ai-memory" element={<AIMemoryPage />} />
                        <Route path="/ai-meal-builder" element={<AIMealBuilderPage />} />
                        <Route path="/food-events" element={<FoodEventsPage />} />
                        <Route path="/privacy-settings" element={<PrivacySettingsPage />} />
                        <Route path="/safety-center" element={<SafetyCenterPage />} />

                        {/* MOOD2FOOD AI 4.0 ROUTES */}
                        <Route path="/daily-food-plan" element={<DailyFoodPlanPage />} />
                        <Route path="/weekly-food-plan" element={<WeeklyFoodPlanPage />} />
                        <Route path="/craving-center" element={<CravingCenterPage />} />
                        <Route path="/food-companion" element={<FoodCompanionPage />} />
                        <Route path="/restaurant-intelligence" element={<RestaurantIntelligencePage />} />
                        <Route path="/compare-restaurants" element={<CompareRestaurantsPage />} />
                        <Route path="/menu-ai" element={<MenuAIPage />} />
                        <Route path="/food-scanner" element={<FoodScannerPage />} />
                        <Route path="/receipt-scanner" element={<ReceiptScannerPage />} />
                        <Route path="/food-timeline" element={<FoodTimelinePage />} />
                        <Route path="/food-profile" element={<FoodProfilePage />} />
                        <Route path="/discover" element={<DiscoverFoodPage />} />
                        <Route path="/surprise-me" element={<SurpriseMePage />} />
                        <Route path="/split-bill" element={<SplitBillPage />} />
                        <Route path="/occasion-planner" element={<OccasionPlannerPage />} />
                        <Route path="/food-trip" element={<FoodTripPlannerPage />} />
                        <Route path="/smart-grocery" element={<SmartGroceryPage />} />
                        <Route path="/leftover-ai" element={<LeftoverAIPage />} />
                        <Route path="/cook-mode" element={<CookModePage />} />
                        <Route path="/food-budget" element={<FoodBudgetPage />} />
                        <Route path="/food-analytics" element={<FoodAnalyticsPage />} />
                        <Route path="/food-achievements" element={<FoodAchievementsPage />} />
                        <Route path="/dining-mode" element={<DiningModePage />} />
                        <Route path="/ai-command-center" element={<AICommandCenterPage />} />
                        <Route path="/admin/ai" element={<AdminAIDashboard />} />

                        <Route path="/about" element={<AboutProjectPage />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/journey" element={<MoodJourney />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                      </Routes>
                    </main>
                  </div>
                  <Footer />
                  <CartDrawer />
                  <BottomNav />
                  <DiningAmbiancePlayer />
                  <MiloAICompanion />
                  <MomoChatbot />
                </div>
              </Router>
            </LocationProvider>
          </CartProvider>
        </MoodProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db/database');
const seedDatabase = require('./db/seed');

const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
const moodRoutes = require('./routes/moodRoutes');
const foodRoutes = require('./routes/foodRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');
const profileRoutes = require('./routes/profileRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const adminRoutes = require('./routes/adminRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const pantryRoutes = require('./routes/pantryRoutes');
const mealPlannerRoutes = require('./routes/mealPlannerRoutes');
const visionRoutes = require('./routes/visionRoutes');
const personalityRoutes = require('./routes/personalityRoutes');
const collectionsRoutes = require('./routes/collectionsRoutes');
const privacyRoutes = require('./routes/privacyRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const ownerRoutes = require('./routes/ownerRoutes');
const foodDnaRoutes = require('./routes/foodDnaRoutes');
const swipeRoutes = require('./routes/swipeRoutes');
const zeroDecisionRoutes = require('./routes/zeroDecisionRoutes');
const journalRoutes = require('./routes/journalRoutes');
const socialFeedRoutes = require('./routes/socialFeedRoutes');
const emergencyFoodRoutes = require('./routes/emergencyFoodRoutes');

const http = require('http');
const { initSocket } = require('./services/socketService');
const deliveryRoutes = require('./routes/deliveryRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const httpServer = http.createServer(app);

// Initialize Socket.IO engine
initSocket(httpServer);

// Enable CORS
app.use(cors());
app.use(express.json());

// Auto-seed database if empty
const foodCount = db.get('SELECT COUNT(*) as count FROM food_items');
if (!foodCount || foodCount.count === 0) {
  console.log('📦 Database empty. Auto-seeding initial foods...');
  seedDatabase();
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    product: 'Mood2Food API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/mood', moodRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/profile', profileRoutes);
const wizardRoutes = require('./routes/wizardRoutes');

app.use('/api/feedback', feedbackRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/pantry', pantryRoutes);
app.use('/api/meal-planner', mealPlannerRoutes);
app.use('/api/vision', visionRoutes);
app.use('/api/personality', personalityRoutes);
const comparisonRoutes = require('./routes/comparisonRoutes');

const waitlistRoutes = require('./routes/waitlistRoutes');
const diningGroupRoutes = require('./routes/diningGroupRoutes');
const budgetRoutes = require('./routes/budgetRoutes');

app.use('/api/collections', collectionsRoutes);
app.use('/api/privacy', privacyRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/owner', ownerRoutes);
app.use('/api/food-dna', foodDnaRoutes);
app.use('/api/swipes', swipeRoutes);
app.use('/api/zero-decision', zeroDecisionRoutes);
const foodBrain4Routes = require('./routes/foodBrain4Routes');

app.use('/api/journal', journalRoutes);
app.use('/api/social', socialFeedRoutes);
app.use('/api/emergency', emergencyFoodRoutes);
app.use('/api/delivery', deliveryRoutes);
app.use('/api/wizard', wizardRoutes);
app.use('/api/comparison', comparisonRoutes);
app.use('/api/waitlist', waitlistRoutes);
app.use('/api/loyalty', loyaltyRoutes);
app.use('/api/dining-groups', diningGroupRoutes);
app.use('/api/budget', budgetRoutes);
app.use('/api', foodBrain4Routes);

// Global Error Handler
app.use(errorHandler);

// Start Server
if (require.main === module) {
  httpServer.listen(PORT, () => {
    console.log(`🚀 Mood to Food Server & Socket.IO listening on http://localhost:${PORT}`);
  });
}

module.exports = app;

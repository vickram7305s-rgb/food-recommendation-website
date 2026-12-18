/**
 * Mood + Weather Context Intelligence Service for Mood2Food v3.0
 */

const WEATHER_MAPPINGS = {
  rainy: {
    condition: 'Rainy 🌧️',
    temperature: 22,
    suggested_categories: ['Soups', 'Hot Snacks', 'Tea & Coffee', 'Biryani'],
    suggested_dishes: ['Hot Chicken Soup', 'Crispy Vegetable Pakoda', 'Masala Chai', 'Hyderabadi Dum Biryani'],
    rationale: 'Cool rainy weather pairs wonderfully with warm soups, hot beverages, and savory comfort foods.'
  },
  hot: {
    condition: 'Hot & Sunny ☀️',
    temperature: 34,
    suggested_categories: ['Fresh Juices', 'Salads', 'Ice Cream', 'Light Meals'],
    suggested_dishes: ['Watermelon Mint Juice', 'Greek Salad Bowl', 'Mango Kulfi', 'Curd Rice'],
    rationale: 'Warm sunny weather calls for hydrating fresh juices, light salads, and cooling desserts.'
  },
  cold: {
    condition: 'Chilly ❄️',
    temperature: 16,
    suggested_categories: ['Spicy Stews', 'Hot Chocolate', 'Sizzlers', 'Ramen'],
    suggested_dishes: ['Hot & Sour Soup', 'Creamy Hot Cocoa', 'Sizzling Paneer Brownie', 'Spicy Noodle Soup'],
    rationale: 'Chilly weather calls for rich, steaming hot meals and warming spices.'
  },
  clear: {
    condition: 'Pleasant 🌤️',
    temperature: 26,
    suggested_categories: ['South Indian', 'Street Food', 'Italian', 'Desserts'],
    suggested_dishes: ['Ghee Roast Dosa', 'Woodfired Pizza', 'Falooda', 'Samosa Chat'],
    rationale: 'Pleasant weather is perfect for outdoor dining and exploring street food favorites.'
  }
};

class WeatherService {
  async getWeatherContext(location = 'Salem') {
    // Current hour simulation / local weather condition match
    const hour = new Date().getHours();
    let condition = 'clear';

    if (hour >= 18 || hour <= 6) {
      condition = 'rainy';
    } else if (hour >= 11 && hour <= 15) {
      condition = 'hot';
    }

    const weatherData = WEATHER_MAPPINGS[condition] || WEATHER_MAPPINGS.clear;

    return {
      location,
      condition: weatherData.condition,
      temperature: weatherData.temperature,
      suggested_categories: weatherData.suggested_categories,
      suggested_dishes: weatherData.suggested_dishes,
      rationale: weatherData.rationale,
      disclaimer: 'Note: Weather recommendations reflect taste preferences for ambient comfort and are not medical advice.'
    };
  }
}

module.exports = new WeatherService();

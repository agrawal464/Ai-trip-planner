const axios = require('axios');

const getWeather = async (req, res) => {
  try {
    const { city } = req.params;
    const apiKey = process.env.OPENWEATHER_API_KEY;
    
    // Convert city to lat/lon first
    const geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apiKey}`;
    const geoRes = await axios.get(geoUrl);
    
    if (!geoRes.data || geoRes.data.length === 0) {
      return res.status(404).json({ message: 'City not found' });
    }

    const { lat, lon } = geoRes.data[0];

    // Get 7 day forecast data (Using regular forecast since OneCall requires CC for free tier now)
    const weatherUrl = `http://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    const weatherRes = await axios.get(weatherUrl);

    // Process to get roughly daily forecasts from the 3-hour chunks
    const dailyForecasts = weatherRes.data.list.filter((item, index) => index % 8 === 0).map(item => ({
      date: item.dt_txt,
      temp: item.main.temp,
      description: item.weather[0].description,
      icon: item.weather[0].icon
    }));

    res.json(dailyForecasts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch weather', error: err.message });
  }
};

module.exports = {
  getWeather
};

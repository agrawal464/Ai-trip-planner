import React, { useEffect, useState } from 'react';
import { Cloud, Sun, CloudRain } from 'lucide-react';
import api from '../utils/api';

const WeatherBar = ({ city }) => {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!city) return;
    const fetchWeather = async () => {
      try {
        const res = await api.get(`/weather/${city}`);
        setForecast(res.data.slice(0, 7)); // 7 days max
      } catch (err) {
        console.error('Weather error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city]);

  if (loading) {
     return <div className="w-full h-16 bg-gray-50 rounded-xl animate-pulse flex items-center justify-center text-sm text-gray-400">Loading forecast...</div>;
  }

  if (forecast.length === 0) return null;

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-3 flex overflow-x-auto space-x-4 no-scrollbar">
      {forecast.map((day, idx) => (
        <div key={idx} className="flex flex-col items-center min-w-[60px] bg-sky-50/50 rounded-lg py-2">
          <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
            {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
          </span>
          <div className="my-1">
             <img src={`http://openweathermap.org/img/wn/${day.icon}.png`} alt={day.description} className="w-8 h-8" />
          </div>
          <span className="text-sm font-bold text-slate-700">{Math.round(day.temp)}°C</span>
        </div>
      ))}
    </div>
  );
};

export default WeatherBar;

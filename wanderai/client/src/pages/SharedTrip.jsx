import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import ActivityCard from '../components/ActivityCard';
import { Copy, Map } from 'lucide-react';

const SharedTrip = () => {
  const { token } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShared = async () => {
      try {
        const res = await api.get(`/trips/share/${token}`);
        setTrip(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchShared();
  }, [token]);

  if (loading) return <div className="text-center pt-24 text-gray-500">Loading shared trip...</div>;
  if (!trip) return <div className="text-center pt-24 text-red-500">Trip not found or link is invalid.</div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center mb-8">
         <span className="inline-block bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">Shared Itinerary</span>
         <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{trip.title}</h1>
         <p className="text-lg text-gray-600">Explore {trip.destination}</p>
         
         <div className="mt-6 flex justify-center space-x-4">
            <Link to="/quiz" className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition">
              Create your own
            </Link>
            <button className="bg-white border-2 border-indigo-100 text-indigo-600 px-6 py-3 rounded-full font-bold shadow-sm hover:bg-indigo-50 transition flex items-center">
              <Copy className="w-4 h-4 mr-2" /> Clone Trip
            </button>
         </div>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg border border-gray-100 p-6 md:p-10 pointer-events-none opacity-90">
         {trip.itinerary.map(dayData => (
            <div key={dayData.day} className="mb-10">
              <div className="mb-4">
                 <h3 className="text-2xl font-bold text-gray-800">Day {dayData.day}</h3>
                 <p className="text-indigo-600 font-medium">{dayData.theme}</p>
              </div>
              <div className="space-y-4">
                 {dayData.activities.map((act, idx) => (
                   <ActivityCard key={idx} activity={act} />
                 ))}
              </div>
            </div>
         ))}
      </div>
    </div>
  );
};

export default SharedTrip;

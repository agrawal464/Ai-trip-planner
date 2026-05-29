import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { TripContext } from '../context/TripContext';
import { Link } from 'react-router-dom';
import { Map, Calendar, DollarSign, Clock } from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const { trips, fetchTrips } = useContext(TripContext);

  useEffect(() => {
    fetchTrips();
  }, []);

  if (!user) return <div className="min-h-screen pt-24 text-center">Please log in to view your profile.</div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-8 flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-500 to-teal-400 opacity-20"></div>
           <img src={user.avatar || 'https://via.placeholder.com/100'} alt="avatar" className="w-24 h-24 rounded-full border-4 border-white shadow-md relative z-10" />
           <div className="relative z-10 text-center md:text-left">
             <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
             <p className="text-gray-500">{user.email}</p>
             <div className="flex justify-center md:justify-start space-x-6 mt-4">
                <div className="text-center">
                  <span className="block text-2xl font-bold text-indigo-600">{trips?.length || 0}</span>
                  <span className="text-xs text-gray-500 uppercase font-semibold">Planned trips</span>
                </div>
             </div>
           </div>
        </div>

        {/* Trips Grid */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Map className="w-6 h-6 mr-2 text-indigo-500" /> My Adventures
        </h2>
        
        {trips && trips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {trips.map(trip => (
               <Link key={trip._id} to={`/itinerary/${trip._id}`} className="block group">
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all transform group-hover:-translate-y-1">
                   <div className="h-32 bg-indigo-100 relative group-hover:bg-indigo-600 transition-colors">
                     <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <span className="bg-white text-indigo-600 font-semibold px-4 py-2 rounded-xl text-sm">View Trip</span>
                     </div>
                   </div>
                   <div className="p-5">
                      <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{trip.title}</h3>
                      <p className="text-sm text-gray-500 mb-3">{trip.destination}</p>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                         <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {trip.numberOfDays} days</span>
                         <span className="flex items-center"><DollarSign className="w-3 h-3 mr-1" /> {trip.budget?.total?.toLocaleString()}</span>
                      </div>
                   </div>
                 </div>
               </Link>
             ))}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-gray-300 rounded-3xl p-12 text-center text-gray-500">
             <Map className="w-12 h-12 text-gray-300 mx-auto mb-4" />
             <p className="text-lg">No adventures planned yet.</p>
             <Link to="/quiz" className="mt-4 inline-block bg-indigo-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-indigo-700 transition">Plan your first trip</Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;

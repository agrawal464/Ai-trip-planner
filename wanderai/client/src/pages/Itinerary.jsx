import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { TripContext } from '../context/TripContext';
import { Calendar, Download, Share2, Map as MapIcon, Info, MapPin } from 'lucide-react';
import ActivityCard from '../components/ActivityCard';
import WeatherBar from '../components/WeatherBar';
import ShareModal from '../components/ShareModal';
import { exportTripToPDF } from '../utils/exportPDF';
import MapView from '../components/MapView';

const Itinerary = () => {
  const { id } = useParams();
  const { currentTrip, getTrip } = useContext(TripContext);
  const [loading, setLoading] = useState(true);
  const [shareOpen, setShareOpen] = useState(false);
  const [activeDay, setActiveDay] = useState(1);

  useEffect(() => {
    const fetchTrip = async () => {
      await getTrip(id);
      setLoading(false);
    };
    fetchTrip();
  }, [id]);

  if (loading) return <div className="min-h-screen pt-24 text-center">Loading your adventure...</div>;
  if (!currentTrip) return <div className="min-h-screen pt-24 text-center text-red-500">Trip not found</div>;

  const totalEst = currentTrip.itinerary.reduce((acc, day) => {
     return acc + day.activities.reduce((sum, act) => sum + (act.estimatedCost || 0), 0);
  }, 0);
  
  const isOverBudget = totalEst > currentTrip.budget.total;

  return (
    <div className="min-h-screen bg-slate-50 pt-16 pb-32">
      {/* Header Banner */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
             <div>
               <h1 className="text-2xl font-bold text-gray-900">{currentTrip.title}</h1>
               <div className="flex items-center text-sm text-gray-500 space-x-4 mt-1">
                 <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {currentTrip.destination}</span>
                 <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" /> {new Date(currentTrip.startDate).toLocaleDateString()} - {new Date(currentTrip.endDate).toLocaleDateString()}</span>
               </div>
             </div>
             <div className="flex space-x-3">
               <button onClick={() => exportTripToPDF(currentTrip)} className="flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl font-medium transition-colors">
                 <Download className="w-4 h-4 mr-2" /> Export PDF
               </button>
               <button onClick={() => setShareOpen(true)} className="flex items-center px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl font-medium transition-colors shadow-sm">
                 <Share2 className="w-4 h-4 mr-2" /> Share
               </button>
             </div>
          </div>
          <div className="mt-4">
             <WeatherBar city={currentTrip.destination.split(',')[0]} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Itinerary */}
        <div className="lg:col-span-7 space-y-6">
           {/* Day Selector */}
           <div className="flex overflow-x-auto space-x-2 pb-2 no-scrollbar">
             {currentTrip.itinerary.map(day => (
               <button
                 key={day.day}
                 onClick={() => setActiveDay(day.day)}
                 className={`px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all shadow-sm ${activeDay === day.day ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
               >
                 Day {day.day}
               </button>
             ))}
           </div>

           {/* Activities for active day */}
           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
             {currentTrip.itinerary.filter(d => d.day === activeDay).map(dayData => (
                <div key={dayData.day}>
                  <div className="mb-6 flex justify-between items-center border-b border-gray-100 pb-4">
                     <div>
                       <h3 className="text-xl font-bold text-gray-800">Day {dayData.day}</h3>
                       <p className="text-sm text-indigo-600 font-medium">{dayData.theme}</p>
                     </div>
                  </div>
                  <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                     {dayData.activities.map((act, idx) => (
                       <ActivityCard key={idx} activity={act} />
                     ))}
                  </div>
                </div>
             ))}
           </div>

           {/* Packing List */}
           {currentTrip.packingList && currentTrip.packingList.length > 0 && (
             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
               <h3 className="font-bold text-lg mb-4 flex items-center text-gray-800">
                 <Info className="w-5 h-5 mr-2 text-indigo-500" /> Packing Checklist
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                 {currentTrip.packingList.map((item, idx) => (
                   <label key={idx} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                     <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                     <span className="text-sm text-gray-700">{item}</span>
                   </label>
                 ))}
               </div>
             </div>
           )}
        </div>

        {/* Right Column - Map & Sticky Budget */}
        <div className="lg:col-span-5 relative">
           <div className="sticky top-48 space-y-6">
             <div className="h-[400px] w-full bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                <MapView query={`${currentTrip.itinerary[activeDay-1]?.activities[0]?.name || ''} ${currentTrip.destination}`} />
             </div>
           </div>
        </div>

      </div>

      {/* Fixed Bottom Budget Bar */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] p-4 z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center px-4">
          <div className="flex items-center space-x-6">
            <div>
              <span className="text-xs text-gray-500 uppercase font-semibold">Total Budget</span>
              <p className="text-xl font-bold">₹{currentTrip.budget.total.toLocaleString()}</p>
            </div>
            <div className="hidden sm:block h-8 w-px bg-gray-200"></div>
            <div>
              <span className="text-xs text-gray-500 uppercase font-semibold">Estimated Cost</span>
              <p className={`text-xl font-bold ${isOverBudget ? 'text-red-500' : 'text-emerald-500'}`}>
                ₹{totalEst.toLocaleString()}
              </p>
            </div>
          </div>
          {isOverBudget && (
            <div className="mt-2 sm:mt-0 bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-medium border border-red-100 text-center">
              ⚠️ Over budget by ₹{(totalEst - currentTrip.budget.total).toLocaleString()}
            </div>
          )}
        </div>
      </div>

      <ShareModal trip={currentTrip} isOpen={shareOpen} onClose={() => setShareOpen(false)} />
    </div>
  );
};

export default Itinerary;

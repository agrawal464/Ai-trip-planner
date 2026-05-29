import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { TripContext } from '../context/TripContext';
import MapView from '../components/MapView';

const MapPage = () => {
  const { id } = useParams();
  const { currentTrip, getTrip } = useContext(TripContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if(!currentTrip || currentTrip._id !== id) {
         await getTrip(id);
      }
      setLoading(false);
    };
    loadData();
  }, [id, currentTrip, getTrip]);

  if (loading) return <div>Loading...</div>;
  if (!currentTrip) return <div>Trip not found</div>;

  return (
    <div className="h-screen w-full pt-16 flex flex-col md:flex-row">
      <div className="w-full md:w-1/3 h-1/3 md:h-full bg-white overflow-y-auto border-r border-gray-200">
         <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Map View</h1>
            <p className="text-gray-500 text-sm mb-6">See all your stops for {currentTrip.title}</p>
            
            {currentTrip.itinerary.map(day => (
               <div key={day.day} className="mb-6">
                 <h3 className="font-semibold text-indigo-600 mb-3 sticky top-0 bg-white py-2 border-b border-gray-100">Day {day.day}: {day.theme}</h3>
                 <div className="space-y-4">
                   {day.activities.map((act, idx) => (
                      <div key={idx} className="flex items-start">
                         <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                           {idx + 1}
                         </div>
                         <div className="ml-3">
                            <p className="font-medium text-gray-800">{act.name}</p>
                            <p className="text-xs text-gray-500 mt-1">{act.time} • {act.description}</p>
                         </div>
                      </div>
                   ))}
                 </div>
               </div>
            ))}
         </div>
      </div>
      <div className="w-full md:w-2/3 h-2/3 md:h-full relative">
         <MapView query={currentTrip.destination} />
      </div>
    </div>
  );
};

export default MapPage;

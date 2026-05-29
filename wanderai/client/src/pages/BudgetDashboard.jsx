import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { TripContext } from '../context/TripContext';
import BudgetChart from '../components/BudgetChart';
import { AlertCircle, TrendingUp, DollarSign, Activity } from 'lucide-react';

const BudgetDashboard = () => {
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

  let estHotel = 0, estFood = 0, estTransport = 0, estActivities = 0;
  
  currentTrip.itinerary.forEach(day => {
    day.activities.forEach(act => {
      const cat = act.category?.toLowerCase() || '';
      const cost = act.estimatedCost || 0;
      if (cat.includes('hotel') || cat.includes('accommodation')) estHotel += cost;
      else if (cat.includes('food') || cat.includes('restaurant')) estFood += cost;
      else if (cat.includes('transport') || cat.includes('travel')) estTransport += cost;
      else estActivities += cost;
    });
  });

  const totalEst = estHotel + estFood + estTransport + estActivities;
  const budget = currentTrip.budget.total;
  const remaining = budget - totalEst;
  const isOver = remaining < 0;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
          <DollarSign className="w-8 h-8 mr-2 text-indigo-600" /> Budget Dashboard
        </h1>

        {isOver ? (
          <div className="mb-8 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start">
            <AlertCircle className="w-6 h-6 text-red-500 mr-3 shrink-0" />
            <div>
              <h3 className="text-red-800 font-semibold">Budget Exceeded</h3>
              <p className="text-red-600 text-sm mt-1">You are ₹{Math.abs(remaining).toLocaleString()} over your total budget. Consider modifying your itinerary to find cheaper options.</p>
            </div>
          </div>
        ) : (
          <div className="mb-8 bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start">
            <TrendingUp className="w-6 h-6 text-emerald-500 mr-3 shrink-0" />
            <div>
              <h3 className="text-emerald-800 font-semibold">Under Budget</h3>
              <p className="text-emerald-600 text-sm mt-1">Great job! You have ₹{remaining.toLocaleString()} left in your budget to upgrade activities or save.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Budget', value: budget, color: 'text-indigo-600' },
            { label: 'Total Estimated', value: totalEst, color: 'text-gray-900' },
            { label: 'Remaining', value: remaining, color: isOver ? 'text-red-500' : 'text-emerald-500' },
            { label: 'Daily Average', value: totalEst / currentTrip.numberOfDays, color: 'text-gray-600' }
          ].map((stat, i) => (
             <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-center">
               <span className="text-sm font-semibold text-gray-500 uppercase mb-1 drop-shadow-sm">{stat.label}</span>
               <span className={`text-3xl font-bold ${stat.color}`}>₹{Math.abs(Math.round(stat.value)).toLocaleString()}</span>
             </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6 text-gray-800">Category Breakdown</h2>
            <BudgetChart data={{ hotel: estHotel, food: estFood, transport: estTransport, activities: estActivities }} />
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6 text-gray-800">Detailed Analytics</h2>
            <div className="space-y-4">
              {[
                { name: 'Accommodation', icon: '🏨', est: estHotel, pct: (estHotel/totalEst)*100 || 0 },
                { name: 'Food & Dining', icon: '🍽️', est: estFood, pct: (estFood/totalEst)*100 || 0 },
                { name: 'Transportation', icon: '🚗', est: estTransport, pct: (estTransport/totalEst)*100 || 0 },
                { name: 'Activities', icon: '🎯', est: estActivities, pct: (estActivities/totalEst)*100 || 0 }
              ].map(cat => (
                 <div key={cat.name} className="flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                   <div className="w-12 h-12 bg-indigo-50 flex items-center justify-center rounded-xl text-2xl mr-4">{cat.icon}</div>
                   <div className="flex-1">
                     <div className="flex justify-between items-center mb-1">
                       <span className="font-semibold text-gray-800">{cat.name}</span>
                       <span className="font-bold text-gray-900">₹{cat.est.toLocaleString()}</span>
                     </div>
                     <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                       <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${cat.pct}%` }}></div>
                     </div>
                   </div>
                 </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BudgetDashboard;

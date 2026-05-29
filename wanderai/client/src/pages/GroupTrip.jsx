import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { TripContext } from '../context/TripContext';
import api from '../utils/api';
import { Users, Mail, UserPlus, ThumbsUp, ThumbsDown, CheckCircle } from 'lucide-react';

const GroupTrip = () => {
  const { id } = useParams();
  const { currentTrip, getTrip } = useContext(TripContext);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getTrip(id);
  }, [id]);

  const inviteMember = async () => {
    if (!email) return;
    setLoading(true);
    try {
      await api.post(`/trips/${id}/invite`, { email });
      setEmail('');
      getTrip(id); // reload trip
    } catch (err) {
      alert("Failed to invite member");
    } finally {
      setLoading(false);
    }
  };

  if (!currentTrip) return null;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
          <Users className="w-8 h-8 mr-3 text-indigo-600" /> Group Collaboration
        </h1>
        <p className="text-gray-500 mb-8">Trip: {currentTrip.title}</p>
        
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8">
           <h3 className="font-bold text-lg mb-4 text-gray-800">Current Members</h3>
           <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex bg-indigo-50 px-4 py-2 rounded-xl items-center border border-indigo-100 shadow-sm transition-transform hover:-translate-y-0.5">
                <span className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold mr-2 text-sm">A</span>
                <div>
                   <p className="text-sm font-semibold text-gray-800 leading-tight border-b border-transparent">Admin (You)</p>
                   <p className="text-xs text-gray-500 leading-tight">Master Controller</p>
                </div>
              </div>
              {currentTrip.groupMembers?.map((m, idx) => (
                <div key={idx} className="flex bg-gray-50 px-4 py-2 rounded-xl items-center border border-gray-100 shadow-sm transition-transform hover:-translate-y-0.5">
                  <span className="w-8 h-8 rounded-full bg-teal-500 text-white flex items-center justify-center font-bold mr-2 text-sm">{m.email.charAt(0).toUpperCase()}</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 leading-tight">{m.email}</p>
                    <p className="text-xs text-gray-500 leading-tight">{m.role}</p>
                  </div>
                </div>
              ))}
           </div>

           <div className="border-t border-gray-100 pt-6">
              <h3 className="font-bold text-lg mb-4 text-gray-800">Invite a Friend</h3>
              <div className="flex space-x-2">
                 <div className="relative flex-1">
                   <Mail className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                   <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email address" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 block text-sm font-medium" />
                 </div>
                 <button onClick={inviteMember} disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition flex items-center gap-2">
                   <UserPlus className="w-5 h-5"/> Invite
                 </button>
              </div>
           </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-lg text-gray-800">Activity Voting</h3>
             <button className="text-sm text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg font-medium hover:bg-indigo-100">Finalize Plan</button>
           </div>
           
           <div className="space-y-4">
             {currentTrip.itinerary?.map(day => day.activities.map((act, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row justify-between items-center bg-gray-50 rounded-xl p-4 border border-gray-100">
                   <div className="flex-1 mb-4 sm:mb-0">
                     <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded mr-2">Day {day.day}</span>
                     <span className="font-semibold text-gray-800">{act.name}</span>
                   </div>
                   <div className="flex space-x-2">
                     <button className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-emerald-100 text-emerald-600 border border-transparent shadow-sm bg-white">
                        <ThumbsUp className="w-5 h-5 mb-1" />
                        <span className="text-xs font-bold leading-none">2</span>
                     </button>
                     <button className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-red-100 text-red-500 border border-transparent shadow-sm bg-white">
                        <ThumbsDown className="w-5 h-5 mb-1" />
                        <span className="text-xs font-bold leading-none">0</span>
                     </button>
                   </div>
                </div>
             )))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default GroupTrip;

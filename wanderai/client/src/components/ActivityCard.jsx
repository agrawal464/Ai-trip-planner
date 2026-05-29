import React, { useState } from 'react';
import { Clock, MapPin, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ActivityCard = ({ activity }) => {
  const [expanded, setExpanded] = useState(false);

  const getCategoryColor = (cat) => {
    switch (cat?.toLowerCase()) {
      case 'food': return 'bg-orange-100 text-orange-700';
      case 'activity': return 'bg-indigo-100 text-indigo-700';
      case 'transport': return 'bg-gray-100 text-gray-700';
      case 'hotel': return 'bg-teal-100 text-teal-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow p-4 mb-3 relative group">
      
      {/* Edit overlay prompt */}
      <button className="absolute top-2 right-2 text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
         Ask AI to Change
      </button>

      <div className="flex justify-between items-start cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex-1 pr-4">
           {/* Header Info */}
           <div className="flex items-center space-x-2 mb-2">
              <span className="flex items-center text-xs font-semibold text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
                <Clock className="w-3 h-3 mr-1" /> {activity.time}
              </span>
              <span className={`text-xs font-medium px-2 py-1 rounded-md ${getCategoryColor(activity.category)}`}>
                {activity.category || 'Location'}
              </span>
           </div>

           {/* Title & Desc */}
           <h4 className="text-lg font-semibold text-gray-800 leading-tight">{activity.name}</h4>
           <p className="text-sm text-gray-600 mt-1 line-clamp-2">{activity.description}</p>
        </div>

        <div className="flex flex-col items-end space-y-2">
           <span className="font-bold text-gray-800 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg shadow-sm border border-emerald-100">
             ₹{activity.estimatedCost || 0}
           </span>
           {expanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
        </div>
      </div>

      {/* Expandable Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 mt-4 border-t border-gray-50 grid grid-cols-2 gap-4">
               <div>
                 <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold block mb-1">Duration</span>
                 <p className="text-sm text-gray-700">{activity.duration || 'Not specified'}</p>
               </div>
               <div>
                 <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold block mb-1">Tips</span>
                 <p className="text-sm text-gray-700">{activity.tips || 'None'}</p>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ActivityCard;

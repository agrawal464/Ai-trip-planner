import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const Quiz = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    destination: '',
    days: 3,
    budget: 15000,
    style: '',
    interests: [],
    energyLevel: '',
    mood: ''
  });

  const updateForm = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const toggleInterest = (interest) => {
    setFormData(prev => {
      if (prev.interests.includes(interest)) {
        return { ...prev, interests: prev.interests.filter(i => i !== interest) };
      }
      return { ...prev, interests: [...prev.interests, interest] };
    });
  };

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
    else generateTrip();
  };

  const generateTrip = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/generate', formData);
      const generatedItinerary = res.data;
      
      // Save full trip using user context if logged in, but for demo we just POST to trips
      const tripRes = await api.post('/trips', {
        ...formData,
        title: generatedItinerary.title,
        startDate: new Date(),
        endDate: new Date(Date.now() + (formData.days * 24 * 60 * 60 * 1000)),
        numberOfDays: formData.days,
        budget: { total: formData.budget },
        preferences: { style: formData.style, interests: formData.interests, mood: formData.mood, energyLevel: formData.energyLevel },
        itinerary: generatedItinerary.itinerary,
        weather: []
      });

      navigate(`/itinerary/${tripRes.data._id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to generate trip. Ensure you are logged in (or using the dummy token).');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <motion.div className="space-y-6" initial={{x: 50, opacity: 0}} animate={{x: 0, opacity: 1}}>
            <h2 className="text-3xl font-bold text-gray-800">Where are you heading?</h2>
            <div>
               <input type="text" placeholder="e.g. Goa, India" value={formData.destination} onChange={e => updateForm('destination', e.target.value)} className="w-full text-xl p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
               <label className="block text-gray-600 mb-2 font-medium">How many days?</label>
               <input type="number" min="1" max="14" value={formData.days} onChange={e => updateForm('days', parseInt(e.target.value))} className="w-full text-xl p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div className="space-y-6" initial={{x: 50, opacity: 0}} animate={{x: 0, opacity: 1}}>
            <h2 className="text-3xl font-bold text-gray-800">What's your total budget?</h2>
            <div className="py-8">
               <p className="text-5xl font-bold text-indigo-600 mb-8 text-center">₹{formData.budget.toLocaleString()}</p>
               <input type="range" min="5000" max="200000" step="1000" value={formData.budget} onChange={e => updateForm('budget', parseInt(e.target.value))} className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div className="space-y-6" initial={{x: 50, opacity: 0}} animate={{x: 0, opacity: 1}}>
            <h2 className="text-3xl font-bold text-gray-800">Who's traveling?</h2>
            <div className="grid grid-cols-2 gap-4">
              {['Solo 🎒', 'Couple ❤️', 'Family 👨👩👧', 'Group 👥'].map(s => (
                <button key={s} onClick={() => updateForm('style', s)} className={`p-6 rounded-2xl border-2 text-xl font-medium transition-all ${formData.style === s ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md transform scale-[1.02]' : 'border-gray-100 bg-white hover:border-gray-200 text-gray-600'}`}>
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div className="space-y-6" initial={{x: 50, opacity: 0}} animate={{x: 0, opacity: 1}}>
            <h2 className="text-3xl font-bold text-gray-800">Select your interests</h2>
            <p className="text-gray-500">Pick at least 3.</p>
            <div className="flex flex-wrap gap-3">
              {['Adventure', 'Food', 'History', 'Nightlife', 'Nature', 'Shopping', 'Wellness', 'Photography', 'Beaches', 'Mountains'].map(int => (
                <button key={int} onClick={() => toggleInterest(int)} className={`px-5 py-3 rounded-full text-sm font-medium border transition-all ${formData.interests.includes(int) ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
                  {int}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 5:
        return (
          <motion.div className="space-y-6" initial={{x: 50, opacity: 0}} animate={{x: 0, opacity: 1}}>
            <h2 className="text-3xl font-bold text-gray-800">Select pace</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {level: 'Relaxed', desc: '2-3 activities/day', emoji: '😌'},
                {level: 'Balanced', desc: '4-5 activities/day', emoji: '⚖️'},
                {level: 'Packed', desc: '6-7 activities/day', emoji: '🔥'}
              ].map(e => (
                <button key={e.level} onClick={() => updateForm('energyLevel', e.level)} className={`p-6 rounded-2xl border-2 text-center transition-all ${formData.energyLevel === e.level ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md transform scale-[1.02]' : 'border-gray-100 bg-white hover:border-gray-200 text-gray-600'}`}>
                  <div className="text-4xl mb-3">{e.emoji}</div>
                  <div className="font-bold text-lg mb-1">{e.level}</div>
                  <div className="text-sm opacity-80">{e.desc}</div>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 6:
        return (
          <motion.div className="space-y-6" initial={{x: 50, opacity: 0}} animate={{x: 0, opacity: 1}}>
            <h2 className="text-3xl font-bold text-gray-800">Trip Mood</h2>
            <div className="grid grid-cols-2 gap-4">
              {['Relax', 'Adventure', 'Romantic', 'Cultural'].map(m => (
                <button key={m} onClick={() => updateForm('mood', m)} className={`p-10 rounded-2xl border-2 text-xl font-bold text-center transition-all ${formData.mood === m ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-xl scale-105' : 'border-gray-100 bg-gray-50 hover:bg-gray-100 text-gray-700'}`}>
                  {m}
                </button>
              ))}
            </div>
          </motion.div>
        );
      default: return null;
    }
  };

  const getValidation = () => {
    switch(step) {
      case 1: return formData.destination.trim().length > 0 && formData.days > 0;
      case 2: return true;
      case 3: return formData.style !== '';
      case 4: return formData.interests.length >= 2;
      case 5: return formData.energyLevel !== '';
      case 6: return formData.mood !== '';
      default: return false;
    }
  };

  if (loading) {
     return (
       <div className="min-h-screen pt-16 bg-slate-50 flex items-center justify-center flex-col">
          <div className="w-24 h-24 relative mb-8">
             <div className="absolute inset-0 rounded-full border-t-4 border-indigo-600 animate-spin"></div>
             <div className="absolute inset-2 rounded-full border-r-4 border-teal-500 animate-spin" style={{animationDirection: 'reverse'}}></div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Building your dream trip...</h2>
          <p className="text-gray-500">Our AI is fetching dates, crunching budgets, and finding local gems.</p>
       </div>
     )
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
           <div className="flex justify-between text-xs font-medium text-gray-400 mb-2">
             <span>Step {step} of 6</span>
             <span>{Math.round((step/6)*100)}%</span>
           </div>
           <div className="w-full bg-gray-200 rounded-full h-2">
             <motion.div className="bg-gradient-to-r from-indigo-600 to-teal-500 h-2 rounded-full" initial={{width: 0}} animate={{width: `${(step/6)*100}%`}} />
           </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            <React.Fragment key={step}>
              {renderStep()}
            </React.Fragment>
          </AnimatePresence>
        </div>

        <div className="flex justify-between items-center">
            <button 
              onClick={() => step > 1 ? setStep(step - 1) : navigate('/')}
              className="px-6 py-3 text-gray-500 font-medium hover:text-gray-800 transition-colors"
            >
              Back
            </button>
            <button 
              onClick={handleNext}
              disabled={!getValidation()}
              className="bg-slate-900 hover:bg-black text-white px-8 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:scale-105"
            >
              {step === 6 ? 'Generate Trip' : 'Continue'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;

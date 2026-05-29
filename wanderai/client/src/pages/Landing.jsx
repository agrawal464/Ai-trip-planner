import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Map, Plane, Compass, Sparkles, Navigation, Globe } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    { icon: <Sparkles />, title: "AI Generation", desc: "Instantly create full itineraries based on your mood." },
    { icon: <Map />, title: "Smart Maps", desc: "Interactive mapping of your daily plans." },
    { icon: <Plane />, title: "Flight Sync", desc: "Connect flights and travel seamless." },
    { icon: <Compass />, title: "Local Secrets", desc: "Discover hidden gems off the beaten path." },
    { icon: <Navigation />, title: "Offline Mode", desc: "Access your trips without internet." },
    { icon: <Globe />, title: "Group Sync", desc: "Collaborate and vote on activities." },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] bg-[bottom_1px_center]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-20 pb-24 sm:pt-32 sm:pb-32 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6"
          >
            Plan Smarter. <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-teal-500">Travel Better.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-2xl text-xl text-slate-600 mx-auto mb-10"
          >
            AI-powered itineraries personalized to your mood, style and budget. Stop stressing and start exploring.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center space-x-4"
          >
            <button 
              onClick={() => navigate('/quiz')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-indigo-500/30 hover:scale-105 transition-all"
            >
              Start Planning
            </button>
            <button className="bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 px-8 py-4 rounded-full font-bold text-lg shadow-sm hover:bg-slate-50 transition-all">
              View Demo
            </button>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Everything you need</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
            >
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-slate-600">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
              <h2 className="text-3xl font-bold">How it Works</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {[
                { step: '1', title: 'Tell us your vibe', desc: 'Answer a few quick questions about your budget, style, and mood.' },
                { step: '2', title: 'AI Magic', desc: 'WanderAI builds a localized, optimized itinerary in seconds.' },
                { step: '3', title: 'Customize & Go', desc: 'Chat to tweak the plan, invite friends, and download as PDF.' },
              ].map(s => (
                <div key={s.step} className="flex flex-col items-center">
                   <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center text-2xl font-bold text-indigo-400 mb-6 relative">
                     {s.step}
                     <div className="absolute inset-0 rounded-full border-2 border-indigo-500/30 animate-pulse"></div>
                   </div>
                   <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                   <p className="text-slate-400">{s.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12 text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} WanderAI. Built for adventurers.</p>
      </footer>
    </div>
  );
};

export default Landing;

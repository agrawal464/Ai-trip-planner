import React, { useState, useContext, useRef, useEffect } from 'react';
import { TripContext } from '../context/TripContext';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const ChatBot = () => {
  const { currentTrip, updateTrip } = useContext(TripContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'ai', text: 'Hi! I am WanderAI. Want to change something about your itinerary?' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [tempItinerary, setTempItinerary] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, tempItinerary]);

  const handleSend = async (text) => {
    if (!text.trim() || !currentTrip) return;

    const userMessage = { role: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', {
        currentItinerary: currentTrip.itinerary,
        userMessage: text
      });
      
      const newItinerary = res.data.itinerary || res.data;
      
      setMessages(prev => [...prev, { role: 'ai', text: 'I have generated an updated itinerary based on your request. Review it below!' }]);
      setTempItinerary(newItinerary);

    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Sorry, I ran into an error updating your itinerary. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const applyChanges = async () => {
    if (!tempItinerary || !currentTrip) return;
    try {
      await updateTrip(currentTrip._id, { itinerary: tempItinerary });
      setTempItinerary(null);
      setMessages(prev => [...prev, { role: 'ai', text: 'Boom! Your itinerary has been updated successfully.' }]);
    } catch(err) {
      alert("Failed to update trip");
    }
  };

  if (!currentTrip) return null;

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all z-50 flex items-center justify-center space-x-2"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="hidden md:inline font-medium pr-2">Modify Trip</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[350px] md:w-[400px] h-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-600 to-indigo-800 text-white flex justify-between items-center shadow-md">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <h3 className="font-semibold text-lg">WanderAI Assistant</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20 p-1 rounded-md transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Prompts */}
            <div className="p-3 bg-gray-50 border-b border-gray-100 flex overflow-x-auto whitespace-nowrap space-x-2 no-scrollbar">
               {['Change Day 2 plan', 'Find cheaper options', 'Add local food spots'].map(prompt => (
                 <button 
                   key={prompt} 
                   onClick={() => handleSend(prompt)}
                   className="text-xs bg-white border border-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full hover:bg-indigo-50 transition-colors shrink-0 shadow-sm"
                 >
                   {prompt}
                 </button>
               ))}
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-sm' : 'bg-white text-gray-800 border border-gray-100 rounded-tl-sm'}`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex space-x-2 items-center">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              )}

              {tempItinerary && !loading && (
                 <div className="w-full bg-white border border-green-200 rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-3 block">Ready to apply changes?</p>
                    <button 
                      onClick={applyChanges}
                      className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2 rounded-lg transition-colors flex justify-center items-center"
                    >
                      Apply Changes
                    </button>
                    <button 
                      onClick={() => setTempItinerary(null)}
                      className="w-full text-center mt-2 text-xs text-gray-400 border-b border-transparent hover:border-gray-400 pb-1"
                    >
                      Discard
                    </button>
                 </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-gray-100">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend(input)}
                  placeholder="Ask for changes..."
                  className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm shadow-inner"
                />
                <button 
                  onClick={() => handleSend(input)}
                  disabled={!input.trim() || loading}
                  className="absolute right-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;

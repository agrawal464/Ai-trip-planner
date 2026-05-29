import React, { useState } from 'react';
import { Share2, Copy, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const ShareModal = ({ trip, isOpen, onClose }) => {
  const [shareLink, setShareLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const generateLink = async () => {
    setLoading(true);
    try {
      const res = await api.post(`/trips/${trip._id}/share`);
      const link = `${window.location.origin}/share/${res.data.shareToken}`;
      setShareLink(link);
    } catch (err) {
      console.error('Share error', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden"
          >
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-semibold text-lg text-gray-800 flex items-center">
                <Share2 className="w-5 h-5 mr-2 text-indigo-600" /> Share "{trip.title}"
              </h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-sm text-gray-600 mb-4">
                Anyone with this link can view your amazing itinerary. They won't be able to edit it unless you invite them.
              </p>

              {!shareLink ? (
                <button 
                  onClick={generateLink}
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition-all shadow-sm disabled:opacity-50 flex justify-center items-center"
                >
                  {loading ? 'Generating...' : 'Generate Share Link'}
                </button>
              ) : (
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Your Link</span>
                  <div className="flex items-center space-x-2">
                    <input 
                      type="text" 
                      readOnly 
                      value={shareLink}
                      className="flex-1 bg-gray-50 border border-gray-200 text-sm text-gray-700 font-mono py-3 px-3 rounded-xl outline-none"
                    />
                    <button 
                      onClick={copyToClipboard}
                      className={`p-3 rounded-xl transition-all flex items-center text-white font-medium shadow-sm ${copied ? 'bg-green-500' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                    >
                      {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ShareModal;

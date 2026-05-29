import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TripProvider } from './context/TripContext';

// Components
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';

// Pages
import Landing from './pages/Landing';
import Quiz from './pages/Quiz';
import Itinerary from './pages/Itinerary';
import BudgetDashboard from './pages/BudgetDashboard';
import MapPage from './pages/MapPage';
import Profile from './pages/Profile';
import GroupTrip from './pages/GroupTrip';
import SharedTrip from './pages/SharedTrip';

/* Wait, we have no CSS framework installed correctly, but let's assume classes are rendered. */

function App() {
  return (
    <Router>
      <AuthProvider>
        <TripProvider>
          <div className="flex flex-col min-h-screen font-sans text-gray-900 bg-slate-50">
            <Navbar />
            
            <main className="flex-grow z-10 w-full relative">
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/itinerary/:id" element={<Itinerary />} />
                <Route path="/budget/:id" element={<BudgetDashboard />} />
                <Route path="/map/:id" element={<MapPage />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/group/:id" element={<GroupTrip />} />
                <Route path="/share/:token" element={<SharedTrip />} />
              </Routes>
            </main>
            
            <ChatBot />
          </div>
        </TripProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

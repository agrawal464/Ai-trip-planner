import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Map, User as UserIcon, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, login, logout } = useContext(AuthContext);

  // Note: For real Google OAuth, you'd integrate the GoogleLogin component properly.
  // We're stubbing a dummy login interaction here since Google integration needs frontend client ID
  const handleDummyLogin = () => {
      // Dummy logic wrapper
      console.log('Would trigger Google Auth Flow');
  };

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <Map className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-teal-500">
              WanderAI
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/profile" className="text-gray-700 hover:text-indigo-600 font-medium px-3 py-2 rounded-md transition-colors">
                  My Trips
                </Link>
                <div className="relative group cursor-pointer flex items-center space-x-2">
                  <img src={user.avatar || 'https://via.placeholder.com/40'} alt="avatar" className="w-10 h-10 rounded-full border-2 border-indigo-100" />
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link to="/profile" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-t-xl">
                      <UserIcon className="w-4 h-4 mr-2" /> Profile
                    </Link>
                    <button onClick={logout} className="flex w-full items-center px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-b-xl">
                      <LogOut className="w-4 h-4 mr-2" /> Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <button 
                onClick={handleDummyLogin}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-medium transition-all hover:scale-105 shadow-sm hover:shadow-md flex items-center"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import { ShieldCheck, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center transform rotate-12">
            <ShieldCheck className="text-white w-6 h-6 -rotate-12" />
          </div>
          <span className="text-white text-2xl font-bold font-display tracking-tight">VoteSecure</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-white/80 font-medium">
          <Link to="/" className={isActive('/') ? 'text-brand-orange' : 'hover:text-white transition-colors'}>Home</Link>
          <Link to="/voting" className={isActive('/voting') ? 'text-brand-orange' : 'hover:text-white transition-colors'}>Voting</Link>
          <Link to="/results" className={isActive('/results') ? 'text-brand-orange' : 'hover:text-white transition-colors'}>Results</Link>
          <Link to="/dashboard" className={isActive('/dashboard') ? 'text-brand-orange' : 'hover:text-white transition-colors'}>Dashboard</Link>
          <Link to="/about" className={isActive('/about') ? 'text-brand-orange' : 'hover:text-white transition-colors'}>About</Link>
        </div>

        <div className="flex items-center gap-4 text-white">
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-all font-medium">
                <User className="w-4 h-4 text-brand-orange" />
                {user.name.split(' ')[0]}
              </Link>
              <button 
                onClick={logout}
                className="text-sm font-bold text-slate-400 hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link 
                to="/login"
                className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-all font-medium"
              >
                Login
              </Link>
              <Link 
                to="/signup"
                className="px-6 py-2 rounded-full bg-brand-orange hover:bg-orange-600 transition-all font-medium shadow-lg shadow-brand-orange/20"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

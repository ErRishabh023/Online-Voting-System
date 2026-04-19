import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ArrowRight, AlertCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login, user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await login();
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user') {
        setError("Login was cancelled. Please keep the window open to verify your identity.");
      } else {
        setError("Identity verification failed. Please try again or check your connection.");
      }
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 shadow-2xl">
          <div className="flex flex-col items-center mb-10">
            <Link to="/" className="inline-flex items-center gap-2 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center transform rotate-12">
                <ShieldCheck className="text-white w-7 h-7 -rotate-12" />
              </div>
              <span className="text-white text-3xl font-bold font-display tracking-tight">VoteSecure</span>
            </Link>
            <h1 className="text-white text-2xl font-bold">Secure Access</h1>
            <p className="text-slate-400 mt-2 text-center text-sm px-4">Authorized identity verification required for blockchain consensus submission.</p>
          </div>

          <div className="space-y-6">
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl flex items-start gap-3"
                >
                  <AlertCircle className="text-red-500 w-5 h-5 mt-0.5 flex-shrink-0" />
                  <p className="text-red-200 text-sm">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full py-4 bg-white text-slate-900 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:bg-slate-100 transition-all shadow-lg shadow-white/5 relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-slate-300 border-t-slate-900 rounded-full animate-spin" />
              ) : (
                <>
                  <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                  Continue with Google
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            
            <p className="text-slate-500 text-[10px] text-center uppercase tracking-widest leading-relaxed">
              By continuing, you verify your cryptographic identity and agree to the decentralized governance protocol.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 text-center">
            <p className="text-slate-500 text-sm">
              New to VoteSecure? <Link to="/signup" className="text-cyan-400 hover:underline">Get Certified</Link>
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 text-slate-500 text-xs font-mono uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2 text-cyan-500/50">
            <ShieldCheck className="w-4 h-4" />
            E2E Encrypted
          </div>
          <div className="w-1 h-1 bg-slate-700 rounded-full" />
          <div>V.2.4 Node #4</div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;

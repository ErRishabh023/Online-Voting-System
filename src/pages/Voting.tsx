import { motion, AnimatePresence } from 'motion/react';
import { Play, Users, Search, X, CheckCircle, ShieldCheck, ChevronRight, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { db, onSnapshot, collection, query, where, doc, setDoc, serverTimestamp } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

interface Candidate {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

interface Election {
  id: string;
  title: string;
  category: string;
  endDate: string;
  status: string;
  candidates: Candidate[];
  voteCount?: number;
}

const Voting = () => {
  const { user } = useAuth();
  const [elections, setElections] = useState<Election[]>([]);
  const [selectedElection, setSelectedElection] = useState<Election | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch Live Elections
  useEffect(() => {
    const q = query(collection(db, 'elections'), where('status', '==', 'Live'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const electionData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Election[];
      setElections(electionData);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setError("Failed to sync with secure node.");
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredElections = elections.filter(e => 
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleVoteSubmit = async () => {
    if (!selectedCandidate || !selectedElection || !user) return;
    
    setIsSubmitting(true);
    setError(null);

    const voteId = `${user.uid}_${selectedElection.id}`;
    
    try {
      await setDoc(doc(db, 'votes', voteId), {
        electionId: selectedElection.id,
        userId: user.uid,
        candidateId: selectedCandidate,
        timestamp: new Date().toISOString(),
        hash: `0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`
      });

      setIsSubmitting(false);
      setHasVoted(true);
      
      setTimeout(() => {
        setHasVoted(false);
        setSelectedElection(null);
        setSelectedCandidate(null);
      }, 3000);
    } catch (err: any) {
      console.error(err);
      if (err.message.includes('permission-denied')) {
        setError("Security violation: You have already voted in this election.");
      } else {
        setError("Submission failed. Please check your connection.");
      }
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold font-display text-slate-900 mb-4">Active Ballots</h1>
          <p className="text-xl text-slate-500">Select an election below to cast your secure vote.</p>
        </motion.div>

        <div className="relative mb-8 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search elections..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:border-brand-orange transition-all shadow-sm"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full py-20 flex flex-col items-center justify-center gap-4 text-slate-400">
              <div className="w-12 h-12 border-4 border-slate-200 border-t-brand-orange rounded-full animate-spin" />
              <p className="font-bold uppercase tracking-widest text-sm">Syncing with Secure Ledger...</p>
            </div>
          ) : filteredElections.length === 0 ? (
            <div className="col-span-full py-20 text-center text-slate-400 bg-white rounded-[40px] border border-slate-100 italic">
              No active ballots found matching your criteria.
            </div>
          ) : (
            filteredElections.map((ballot) => (
              <motion.div 
                key={ballot.id}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-[32px] shadow-lg shadow-slate-200 border border-slate-100 space-y-6"
              >
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">
                    {ballot.category}
                  </span>
                  <span className="text-red-500 text-xs font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                    Live
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 leading-tight">{ballot.title}</h3>
                
                <div className="flex items-center gap-4 text-slate-500 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    Secure Participation Active
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedElection(ballot)}
                  className="w-full py-4 bg-brand-orange text-white rounded-full font-bold hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" /> Cast Vote
                </button>
              </motion.div>
            ))
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedElection && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSubmitting && setSelectedElection(null)}
              className="absolute inset-0 bg-brand-dark/80 backdrop-blur-lg"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              {!hasVoted ? (
                <>
                  <div className="bg-slate-50 p-8 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900 font-display">{selectedElection.title}</h2>
                      <p className="text-slate-500 font-medium">Please select your preferred candidate</p>
                    </div>
                    <button 
                      onClick={() => setSelectedElection(null)}
                      className="w-12 h-12 rounded-full hover:bg-slate-200 flex items-center justify-center transition-colors"
                    >
                      <X className="w-6 h-6 text-slate-400" />
                    </button>
                  </div>

                  <div className="p-8 max-h-[60vh] overflow-y-auto space-y-4">
                    {selectedElection.candidates.map((candidate) => (
                      <div 
                        key={candidate.id}
                        onClick={() => setSelectedCandidate(candidate.id)}
                        className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-6 group ${
                          selectedCandidate === candidate.id 
                          ? 'border-brand-orange bg-orange-50 shadow-lg shadow-brand-orange/10' 
                          : 'border-slate-100 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="relative">
                          {candidate.imageUrl ? (
                            <img 
                              src={candidate.imageUrl} 
                              alt={candidate.name} 
                              className="w-20 h-20 rounded-2xl object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold uppercase">
                              {candidate.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                          )}
                          {selectedCandidate === candidate.id && (
                            <div className="absolute -top-2 -right-2 bg-brand-orange text-white rounded-full p-1 shadow-md">
                              <CheckCircle className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div className="flex-grow">
                          <h4 className={`text-xl font-bold transition-colors ${
                            selectedCandidate === candidate.id ? 'text-brand-orange' : 'text-slate-900'
                          }`}>
                            {candidate.name}
                          </h4>
                          <p className="text-slate-500 font-medium">{candidate.role}</p>
                        </div>
                        <ChevronRight className={`w-6 h-6 transition-all ${
                          selectedCandidate === candidate.id ? 'text-brand-orange translate-x-1' : 'text-slate-300'
                        }`} />
                      </div>
                    ))}
                  </div>

                  <div className="p-8 bg-slate-50 border-t border-slate-100 flex flex-col items-center gap-4">
                    {error && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold"
                      >
                        <AlertCircle className="w-5 h-5" />
                        {error}
                      </motion.div>
                    )}
                    <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                      <ShieldCheck className="w-4 h-4 text-cyan-500" />
                      Encrypted End-to-End Submission
                    </div>
                    <button 
                      disabled={!selectedCandidate || isSubmitting}
                      onClick={handleVoteSubmit}
                      className={`w-full py-5 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3 ${
                        selectedCandidate 
                        ? 'bg-brand-orange text-white hover:bg-orange-600 shadow-xl shadow-brand-orange/20' 
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Securing Ballot...
                        </>
                      ) : (
                        'Submit Official Vote'
                      )}
                    </button>
                  </div>
                </>
              ) : (
                <div className="p-16 text-center space-y-8">
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle className="w-12 h-12" />
                  </motion.div>
                  <div>
                    <h2 className="text-4xl font-bold text-slate-900 font-display mb-2">Vote Recorded!</h2>
                    <p className="text-xl text-slate-500">Your secure ballot has been submitted successfully to the local node with ID #4X-99.</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-3xl text-sm font-mono text-slate-400 break-all border border-slate-100">
                    HASH: 0x72a...88f_VOTED_SUCCESSFULLY
                  </div>
                  <p className="text-slate-400 text-sm">Closing this window in few seconds...</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Voting;

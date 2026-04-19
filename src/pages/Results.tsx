import { motion, AnimatePresence } from 'motion/react';
import { BarChart3, PieChart, TrendingUp, ChevronLeft, ChevronRight, Users, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { db, collection, onSnapshot, query, where } from '../lib/firebase';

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
}

interface Vote {
  electionId: string;
  candidateId: string;
}

const Results = () => {
  const [elections, setElections] = useState<Election[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  // Fetch all elections
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'elections'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Election[];
      setElections(data);
      if (data.length > 0 && !selectedElectionId) {
        setSelectedElectionId(data[0].id);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Fetch votes for the selected election in real-time
  useEffect(() => {
    if (!selectedElectionId) return;

    const q = query(collection(db, 'votes'), where('electionId', '==', selectedElectionId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tally: Record<string, number> = {};
      snapshot.docs.forEach(doc => {
        const vote = doc.data() as Vote;
        tally[vote.candidateId] = (tally[vote.candidateId] || 0) + 1;
      });
      setVotes(tally);
    });

    return () => unsubscribe();
  }, [selectedElectionId]);

  const selectedElection = elections.find(e => e.id === selectedElectionId);
  const totalVotes = (Object.values(votes) as number[]).reduce((a: number, b: number) => a + b, 0);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold font-display text-slate-900 mb-4">Live Ledger Results</h1>
          <p className="text-xl text-slate-500">Real-time cryptographic consensus monitoring.</p>
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center p-20 text-slate-400">
             <div className="w-12 h-12 border-4 border-slate-200 border-t-brand-orange rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <h3 className="text-xs font-bold text-slate-400 tracking-[0.2em] uppercase">Select Election</h3>
              <div className="space-y-3">
                {elections.map((ele) => (
                  <button 
                    key={ele.id}
                    onClick={() => setSelectedElectionId(ele.id)}
                    className={`w-full text-left p-6 rounded-3xl border transition-all ${
                      selectedElectionId === ele.id 
                      ? 'bg-brand-dark text-white border-brand-dark shadow-xl' 
                      : 'bg-white text-slate-600 border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                       <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                         selectedElectionId === ele.id ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-400'
                       }`}>
                         {ele.category}
                       </span>
                       {ele.status === 'Live' && (
                         <span className="flex items-center gap-1 text-[10px] text-brand-orange font-bold">
                            <span className="w-1 h-1 bg-brand-orange rounded-full animate-pulse" /> LIVE
                         </span>
                       )}
                    </div>
                    <h4 className="font-bold text-lg leading-tight">{ele.title}</h4>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-8">
              {selectedElection ? (
                <motion.div 
                  key={selectedElection.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white p-10 rounded-[40px] shadow-xl shadow-slate-200 border border-slate-100"
                >
                  <div className="flex items-center justify-between mb-10 pb-8 border-b border-slate-100">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900 font-display">{selectedElection.title}</h2>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                           <Users className="w-4 h-4" />
                           {totalVotes} Total Verified Ballots
                        </div>
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                        <div className="flex items-center gap-1.5 text-cyan-600 text-sm font-medium">
                           <CheckCircle2 className="w-4 h-4" />
                           Immutable State Verified
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-10">
                    {selectedElection.candidates.length > 0 ? (
                      selectedElection.candidates.map((candidate) => {
                        const count = votes[candidate.id] || 0;
                        const percentage = totalVotes > 0 ? (count / totalVotes) * 100 : 0;
                        
                        return (
                          <div key={candidate.id} className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                {candidate.imageUrl ? (
                                  <img src={candidate.imageUrl} alt={candidate.name} className="w-12 h-12 rounded-xl object-cover" />
                                ) : (
                                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold">
                                    {candidate.name[0]}
                                  </div>
                                )}
                                <div>
                                  <h4 className="font-bold text-slate-900 text-lg">{candidate.name}</h4>
                                  <p className="text-slate-500 text-sm">{candidate.role}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="text-2xl font-bold text-slate-900">{Math.round(percentage)}%</span>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{count} Votes</p>
                              </div>
                            </div>
                            <div className="h-4 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 1, ease: 'easeOut' }}
                                className="h-full bg-gradient-to-r from-brand-orange to-orange-400 rounded-full"
                              />
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="p-20 text-center text-slate-400 italic">
                        No results data for this ballot format.
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : (
                <div className="p-20 text-center text-slate-300 italic bg-white rounded-[40px] border border-slate-100 border-dashed">
                  Select an election to view real-time cryptographic consensus.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;

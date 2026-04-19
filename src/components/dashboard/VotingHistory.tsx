import { useState, useEffect } from 'react';
import { Clock, CheckCircle, Hash, Loader2 } from 'lucide-react';
import { db, collection, onSnapshot, query, where } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

interface VoteRecord {
  id: string;
  electionId: string;
  candidateId: string;
  timestamp: string;
  hash: string;
}

interface ElectionMap {
  [id: string]: {
    title: string;
    candidates: { id: string, name: string }[];
  }
}

const VotingHistory = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<VoteRecord[]>([]);
  const [elections, setElections] = useState<ElectionMap>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Fetch Elections first to have the map
    const unsubElections = onSnapshot(collection(db, 'elections'), (snap) => {
      const map: ElectionMap = {};
      snap.docs.forEach(doc => {
        map[doc.id] = {
          title: doc.data().title,
          candidates: doc.data().candidates
        };
      });
      setElections(map);
    });

    // Fetch user votes
    const q = query(collection(db, 'votes'), where('userId', '==', user.uid));
    const unsubVotes = onSnapshot(q, (snap) => {
      const records = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as VoteRecord[];
      
      // Sort by timestamp descending
      records.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      
      setHistory(records);
      setLoading(false);
    });

    return () => {
      unsubElections();
      unsubVotes();
    };
  }, [user]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-slate-400 gap-4">
        <Loader2 className="w-10 h-10 animate-spin" />
        <p className="font-bold uppercase tracking-widest text-sm">Syncing Personal Ledger...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-8">
           <h2 className="text-3xl font-bold text-slate-900 font-display">Voting History</h2>
           <span className="px-4 py-1.5 bg-slate-50 text-slate-500 rounded-full text-xs font-bold uppercase tracking-widest">
             {history.length} Ballots Discovered
           </span>
        </div>
        
        <div className="space-y-6">
          {history.length === 0 ? (
            <div className="p-20 text-center text-slate-400 italic border-2 border-dashed border-slate-100 rounded-[32px]">
              No voting records found in your identity's consensus history.
            </div>
          ) : (
            history.map((record) => {
              const election = elections[record.electionId];
              const candidate = election?.candidates.find(c => c.id === record.candidateId);

              return (
                <div key={record.id} className="p-6 rounded-3xl border border-slate-100 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-brand-orange/20 transition-colors group">
                  <div className="flex items-center gap-6 text-left text-blue-300">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-brand-orange border border-slate-100">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-900">{election?.title || 'Unknown Election'}</h4>
                      <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                        <Clock className="w-4 h-4" /> {new Date(record.timestamp).toLocaleDateString()} at {new Date(record.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:items-end gap-2 text-left md:text-right">
                    <div className="text-sm font-bold text-slate-900">Voted For: <span className="text-brand-orange">{candidate?.name || 'Unknown Candidate'}</span></div>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <Hash className="w-3 h-3" /> {record.hash}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default VotingHistory;

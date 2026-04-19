import { motion, AnimatePresence } from 'motion/react';
import { Shield, Users, BarChart, Settings, PlusCircle, CheckCircle, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { db, collection, onSnapshot } from '../lib/firebase';
import ElectionForm from '../components/Admin/ElectionForm';

interface Election {
  id: string;
  title: string;
  status: string;
  voteCount?: number;
}

const Admin = () => {
  const [showForm, setShowForm] = useState(false);
  const [elections, setElections] = useState<Election[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'elections'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Election[];
      setElections(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
             <Shield className="text-brand-orange w-8 h-8" />
             <h1 className="text-5xl font-bold font-display text-slate-900">Admin Control Center</h1>
          </div>
          <p className="text-xl text-slate-500">Manage elections, voters, and platform security settings.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
           {[
             { icon: Users, label: "Total Voters", value: "12,405" },
             { icon: BarChart, label: "Elections in Ledger", value: elections.length },
             { icon: CheckCircle, label: "Verified Claims", value: "98%" },
             { icon: Shield, label: "System Status", value: "Secure" }
           ].map((stat, i) => (
             <div key={i} className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-4">
                  <stat.icon className="text-brand-orange w-6 h-6" />
                </div>
                <p className="text-slate-500 font-medium text-sm">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
             </div>
           ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 min-h-[400px]">
                 <AnimatePresence mode="wait">
                   {!showForm ? (
                     <motion.div 
                       key="list"
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       exit={{ opacity: 0 }}
                     >
                        <div className="flex items-center justify-between mb-8">
                           <h2 className="text-2xl font-bold text-slate-900">Election Management</h2>
                           <button 
                             onClick={() => setShowForm(true)}
                             className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-slate-800 transition-all"
                           >
                              <PlusCircle className="w-4 h-4" /> Create New
                           </button>
                        </div>
                        
                        {loading ? (
                          <div className="flex justify-center py-20">
                             <Loader2 className="w-10 h-10 animate-spin text-slate-300" />
                          </div>
                        ) : (
                          <div className="space-y-4">
                             {elections.map((election) => (
                               <div key={election.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:border-brand-orange/20 transition-all">
                                  <div>
                                     <h4 className="font-bold text-slate-900">{election.title}</h4>
                                     <p className="text-sm text-slate-500">Node sync active</p>
                                  </div>
                                  <div className="flex items-center gap-4">
                                     <span className={`px-3 py-1 rounded-full text-xs font-bold ${election.status === 'Live' ? 'bg-green-50 text-green-600' : 'bg-slate-200 text-slate-600'}`}>
                                        {election.status}
                                     </span>
                                     <button className="text-slate-400 hover:text-slate-600">
                                        <Settings className="w-5 h-5" />
                                     </button>
                                  </div>
                               </div>
                             ))}
                             {elections.length === 0 && (
                               <div className="p-20 text-center text-slate-400 italic">No elections deployed yet.</div>
                             )}
                          </div>
                        )}
                     </motion.div>
                   ) : (
                     <ElectionForm 
                       onCancel={() => setShowForm(false)} 
                       onSuccess={() => setShowForm(false)} 
                     />
                   )}
                 </AnimatePresence>
              </div>
           </div>

           <div className="space-y-8">
              <div className="bg-brand-dark p-8 rounded-[40px] text-white space-y-6">
                 <h3 className="text-xl font-bold font-display">System Alerts</h3>
                 <div className="space-y-4">
                    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-start gap-4">
                       <div className="w-2 h-2 mt-2 bg-brand-orange rounded-full" />
                       <p className="text-sm text-white/70">Database sync completed successfully.</p>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-start gap-4">
                       <div className="w-2 h-2 mt-2 bg-brand-orange rounded-full" />
                       <p className="text-sm text-white/70">Security audit passed for Node #4.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;

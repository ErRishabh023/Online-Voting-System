import { Clock, Shield, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Overview = ({ displayName }: { displayName: string }) => {
  const navigate = useNavigate();
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-r from-brand-dark to-slate-800 p-12 rounded-[40px] text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-lg">
          <h2 className="text-4xl font-bold font-display mb-4 text-brand-orange italic">Welcome back, {displayName.split(' ')[0]}!</h2>
          <p className="text-white/70 text-lg">You have 2 pending ballots for this week. Your participation helps shape the future of our community.</p>
          <button 
            onClick={() => navigate('/voting')}
            className="mt-8 px-8 py-3 bg-brand-orange text-white rounded-full font-bold hover:bg-orange-600 transition-all shadow-lg shadow-brand-orange/20"
          >
            View Pending Votes
          </button>
        </div>
        <Shield className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 -rotate-12" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 space-y-6">
          <h4 className="font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-brand-orange" /> Recent Activity
          </h4>
          <div className="space-y-4">
            {[
              { title: "Voted in Project Alpha", time: "2 hours ago" },
              { title: "Profile updated", time: "1 day ago" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                <span className="text-slate-700 font-medium">{item.title}</span>
                <span className="text-slate-400 text-xs">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 space-y-6">
          <h4 className="font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-5 h-5 text-brand-orange" /> Upcoming Deadlines
          </h4>
          <div className="space-y-4">
            {[
              { title: "Board Election", time: "May 25, 2026" },
              { title: "Holiday Survey", time: "May 28, 2026" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                <span className="text-slate-700 font-medium">{item.title}</span>
                <span className="text-brand-orange font-bold text-xs">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;

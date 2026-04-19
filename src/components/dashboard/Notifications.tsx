import { Bell, Info, ShieldAlert, CheckCircle } from 'lucide-react';

const Notifications = () => {
  const notifications = [
    { id: 1, type: 'info', title: 'New Election Open', message: 'The City Council Referendum is now live for voting.', time: '2h ago' },
    { id: 2, type: 'alert', title: 'Security Update', message: 'You have signed in from a new device (iPhone 15).', time: '1d ago' },
    { id: 3, type: 'success', title: 'Vote Confirmed', message: 'Your vote for Project Alpha was successfully recorded.', time: '2d ago' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-900 font-display">Notifications</h2>
          <button className="text-sm font-bold text-brand-orange hover:underline">Mark all as read</button>
        </div>
        
        <div className="space-y-4">
          {notifications.map((notif) => (
            <div key={notif.id} className="p-6 rounded-3xl border border-slate-50 bg-slate-50/50 flex gap-6 items-start hover:bg-white hover:border-slate-100 transition-all">
              <div className={`p-3 rounded-2xl ${
                notif.type === 'alert' ? 'bg-red-100 text-red-600' : 
                notif.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
              }`}>
                {notif.type === 'alert' ? <ShieldAlert className="w-6 h-6" /> : 
                 notif.type === 'success' ? <CheckCircle className="w-6 h-6" /> : <Info className="w-6 h-6" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-900">{notif.title}</h4>
                  <span className="text-xs text-slate-400 font-medium">{notif.time}</span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{notif.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;

import { CreditCard, Check, Zap, Shield } from 'lucide-react';

const Subscription = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100">
        <h2 className="text-3xl font-bold text-slate-900 font-display mb-8">Service Plan</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-[32px] bg-brand-dark text-white space-y-6 relative overflow-hidden">
            <Zap className="absolute -right-6 -top-6 w-32 h-32 text-white/5 -rotate-12" />
            <div className="relative z-10">
              <span className="px-3 py-1 bg-brand-orange text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-4 inline-block">Current Plan</span>
              <h3 className="text-4xl font-bold font-display italic">Enterprise Pro</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-brand-orange">$0</span>
                <span className="text-slate-400 text-sm">/ sponsored by Org</span>
              </div>
            </div>

            <ul className="space-y-4 pt-6 border-t border-white/10">
              {["Unlimited Official Elections", "Priority Node Processing", "Digital ID Concierge", "Team Collaboration"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-brand-orange" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-[32px] border border-slate-100 bg-slate-50 space-y-8">
             <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-sm border border-slate-100">
                  <CreditCard className="w-7 h-7" />
                </div>
                <div>
                   <h4 className="font-bold text-slate-900">Payment method</h4>
                   <p className="text-slate-500 text-sm">Visa ending in •••• 4242</p>
                </div>
             </div>
             
             <div className="space-y-4">
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500 font-medium">Billing Cycle</span>
                   <span className="text-slate-900 font-bold">Monthly</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500 font-medium">Next Invoice</span>
                   <span className="text-slate-900 font-bold">May 19, 2026</span>
                </div>
             </div>

             <button className="w-full py-4 bg-white text-slate-900 rounded-2xl border border-slate-200 font-bold hover:bg-slate-100 transition-all text-sm">
               Manage Billing Settings
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;

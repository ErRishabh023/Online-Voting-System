import { Settings as SettingsIcon, Globe, Lock, Bell, Trash2 } from 'lucide-react';

const Settings = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100">
        <h2 className="text-3xl font-bold text-slate-900 font-display mb-10 text-left">Account Settings</h2>
        
        <div className="space-y-12">
          {/* General Section */}
          <section className="space-y-6">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
              <Globe className="w-4 h-4" /> Localization
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2 text-left">
                <label className="text-sm font-bold text-slate-700">Preferred Language</label>
                <select className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl text-slate-600 focus:outline-none focus:border-brand-orange">
                  <option>English (US)</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
              <div className="space-y-2 text-left">
                <label className="text-sm font-bold text-slate-700">Time Zone</label>
                <select className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl text-slate-600 focus:outline-none focus:border-brand-orange">
                  <option>Pacific Time (PT)</option>
                  <option>Eastern Time (ET)</option>
                  <option>Universal Time (UTC)</option>
                </select>
              </div>
            </div>
          </section>

          {/* Privacy Section */}
          <section className="space-y-6 pt-12 border-t border-slate-100">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
              <Lock className="w-4 h-4" /> Privacy & Security
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Public Profile Visibility', desc: 'Allow others to see your voting frequency.', default: true },
                { label: 'Two-Factor Authentication', desc: 'Secure your account with multi-factor check.', default: true },
                { label: 'Hide Ledger Identity', desc: 'Anonymize your name on public transparency ledgers.', default: false }
              ].map((setting, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-3xl border border-slate-100/50">
                  <div>
                    <h4 className="font-bold text-slate-900">{setting.label}</h4>
                    <p className="text-slate-500 text-sm">{setting.desc}</p>
                  </div>
                  <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${setting.default ? 'bg-brand-orange' : 'bg-slate-200'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${setting.default ? 'translate-x-6' : 'translate-x-0'}`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Danger Zone */}
          <section className="pt-12 border-t border-slate-100">
             <div className="p-8 rounded-[32px] bg-red-50 border border-red-100 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-left">
                   <h4 className="font-bold text-red-900">Deactivate Account</h4>
                   <p className="text-red-700/70 text-sm">Once you delete your account, there is no going back. Please be certain.</p>
                </div>
                <button className="px-8 py-3 bg-red-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-red-700 transition-all text-sm shrink-0">
                  <Trash2 className="w-4 h-4" /> Delete Forever
                </button>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Settings;

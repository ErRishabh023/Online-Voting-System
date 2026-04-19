import { User, Mail, Shield, MapPin, Calendar } from 'lucide-react';

const Profile = ({ user }: { user: any }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100">
        <h2 className="text-3xl font-bold text-slate-900 font-display mb-8">Personal Information</h2>
        
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <User className="w-5 h-5 text-brand-orange" />
                <span className="text-slate-900 font-medium">{user?.name || 'Authorized User'}</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Email Address</label>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Mail className="w-5 h-5 text-brand-orange" />
                <span className="text-slate-900 font-medium">{user?.email || 'user@example.com'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Location</label>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <MapPin className="w-5 h-5 text-brand-orange" />
                <span className="text-slate-900 font-medium">San Francisco, CA</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Member Since</label>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Calendar className="w-5 h-5 text-brand-orange" />
                <span className="text-slate-900 font-medium">April 2026</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-cyan-50/50 rounded-3xl border border-cyan-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-600">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Document Verification</h4>
              <p className="text-slate-500 text-sm">Your identity has been verified with government-issued ID.</p>
            </div>
          </div>
          <span className="px-4 py-2 bg-white text-cyan-600 rounded-full text-xs font-bold border border-cyan-100">
            LEVEL 3 SECURE
          </span>
        </div>
      </div>
    </div>
  );
};

export default Profile;

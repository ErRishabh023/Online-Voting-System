import { 
  User as UserIcon, 
  Shield, 
  CreditCard, 
  Clock, 
  Bell, 
  Settings as SettingsIcon,
  LayoutDashboard,
  LogOut
} from 'lucide-react';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Overview from '../components/dashboard/Overview';
import Profile from '../components/dashboard/Profile';
import VotingHistory from '../components/dashboard/VotingHistory';
import Notifications from '../components/dashboard/Notifications';
import Subscription from '../components/dashboard/Subscription';
import Settings from '../components/dashboard/Settings';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const displayName = user?.name || 'Voter';
  const displayEmail = user?.email || 'voter@example.com';
  const Initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'VS';

  const menuItems = [
    { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
    { icon: UserIcon, label: "Profile", path: "/dashboard/profile" },
    { icon: Clock, label: "Voting History", path: "/dashboard/history" },
    { icon: Bell, label: "Notifications", path: "/dashboard/notifications" },
    { icon: CreditCard, label: "Subscription", path: "/dashboard/subscription" },
    { icon: SettingsIcon, label: "Settings", path: "/dashboard/settings" },
  ];

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/dashboard/';
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-4">
             <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-brand-dark rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-xl ring-4 ring-offset-2 ring-brand-orange/10">
                  {Initials}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{displayName}</h3>
                <p className="text-slate-500 text-sm">{displayEmail}</p>
                <div className="flex items-center gap-2 mt-4 text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold">
                   <Shield className="w-3 h-3" /> Verified Identity
                </div>
             </div>

             <nav className="bg-white p-4 rounded-[32px] shadow-sm border border-slate-100 sticky top-32">
                <div className="mb-4">
                  {menuItems.map((item, i) => {
                    const active = isActive(item.path);
                    return (
                      <Link 
                        key={i} 
                        to={item.path}
                        className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all font-medium mb-1 last:mb-0 ${
                          active 
                            ? 'bg-orange-50 text-brand-orange shadow-sm shadow-brand-orange/5' 
                            : 'text-slate-600 hover:text-brand-orange hover:bg-slate-50'
                        }`}
                      >
                        <item.icon className={`w-5 h-5 transition-colors ${active ? 'text-brand-orange' : 'text-slate-400 group-hover:text-brand-orange'}`} />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold"
                  >
                    <LogOut className="w-5 h-5" />
                    Secure Logout
                  </button>
                </div>
             </nav>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-3">
             <Routes>
                <Route path="/" element={<Overview displayName={displayName} />} />
                <Route path="/profile" element={<Profile user={user} />} />
                <Route path="/history" element={<VotingHistory />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/subscription" element={<Subscription />} />
                <Route path="/settings" element={<Settings />} />
             </Routes>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

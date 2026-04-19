import { 
  ShieldCheck, 
  BarChart3, 
  Users, 
  MoveRight, 
  Play, 
  Shield, 
  Check, 
  ChevronRight, 
  ChevronLeft 
} from 'lucide-react';
import { motion } from 'motion/react';

import { Link, useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-dark">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-[0.2em] text-sm">
            <span>SECURE</span>
            <span className="w-1 h-1 bg-cyan-400 rounded-full" />
            <span>TRANSPARENT</span>
            <span className="w-1 h-1 bg-cyan-400 rounded-full" />
            <span>REPUBLIC</span>
          </div>
          
          <h1 className="text-7xl lg:text-8xl font-bold font-display leading-[0.9] text-white">
            Online <br />
            <span className="text-brand-orange">Voting</span> <br />
            System
          </h1>
          
          <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
            Experience the future of democratic participation. Secure, transparent, and accessible voting for organizations of all sizes.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => navigate('/voting')}
              className="px-8 py-4 bg-brand-orange rounded-full text-white font-bold text-lg flex items-center gap-2 hover:bg-orange-600 transition-all group"
            >
              Start Voting <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => navigate('/admin')}
              className="px-8 py-4 rounded-full text-white border border-white/20 font-bold text-lg flex items-center gap-2 hover:bg-white/5 transition-all"
            >
              Admin Panel <Shield className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          <div className="relative w-full aspect-square max-w-[500px] flex items-center justify-center">
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 border border-cyan-500/30 rounded-full" 
            />
            <motion.div 
              animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.3, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute inset-12 border border-blue-500/20 rounded-full" 
            />
            
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
               <svg width="450" height="450" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-cyan-400">
                 <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" className="animate-[spin_60s_linear_infinite]"/>
                 <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" strokeDasharray="10 10" className="animate-[spin_40s_linear_infinite_reverse]"/>
                 <path d="M200 100 V300 M100 200 H300" stroke="currentColor" strokeWidth="0.5"/>
                 <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="0.5"/>
               </svg>
            </div>

            <div className="relative z-10 w-56 h-72 flex flex-col items-center justify-end pb-12">
               <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent blur-3xl rounded-full" />
               <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="relative z-20 w-32 h-48 text-white/40 fill-white/40"
               >
                 <svg viewBox="0 0 100 140" className="w-full h-full">
                    <path d="M50 10 L55 25 H45 Z M50 25 Q80 25 80 60 V130 H20 V60 Q20 25 50 25 Z" fill="currentColor" />
                    <rect x="40" y="80" width="20" height="30" rx="4" fill="rgba(255,255,255,0.2)" />
                 </svg>
               </motion.div>
               <div className="w-48 h-12 bg-white/10 backdrop-blur-2xl rounded-[100%] border border-white/20 flex items-center justify-center mt-[-20px] shadow-[0_0_50px_rgba(34,211,238,0.3)]">
                  <div className="w-32 h-4 bg-cyan-400/20 rounded-full blur-md" />
               </div>
            </div>

            <div className="absolute flex flex-col gap-6 -right-12 top-1/4 z-30">
               {[
                 { icon: ShieldCheck, title: "Encryption", desc: "Authentication" },
                 { icon: BarChart3, title: "Real-time Results", desc: "Live analytics dashboard" },
                 { icon: Users, title: "Verified Voters", desc: "Identity verification" }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: 40 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.8 + (i * 0.2), type: "spring", stiffness: 100 }}
                   className="bg-white/5 backdrop-blur-2xl border border-white/10 p-4 rounded-2xl flex items-center gap-4 w-72 group hover:bg-white/10 transition-all cursor-pointer hover:border-cyan-500/50"
                 >
                   <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center shrink-0 border border-cyan-500/30">
                     <item.icon className="text-cyan-400 w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-white font-bold">{item.title}</h3>
                     <p className="text-white/60 text-sm whitespace-nowrap group-hover:text-cyan-300 transition-colors">{item.desc}</p>
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-2 bg-white/40 rounded-full"
          />
        </div>
      </div>
    </section>
  );
};

const ElectionsSection = () => {
  const navigate = useNavigate();
  const elections = [
    {
      id: 1,
      tag: "Education",
      image: "https://picsum.photos/seed/students/800/600",
      title: "2026 Student Council President Election",
      ends: "Ends May 1",
      votes: "1,247 votes",
      turnout: 68
    },
    {
      id: 2,
      tag: "Corporate",
      image: "https://picsum.photos/seed/office/800/600",
      title: "Company Annual Team Building Destination",
      ends: "Ends May 16",
      votes: "892 votes",
      turnout: 74
    },
    {
      id: 3,
      tag: "Community",
      image: "https://picsum.photos/seed/park/800/600",
      title: "Community Park Renovation Project",
      ends: "Ends Apr 26",
      votes: "2,156 votes",
      turnout: 82
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h5 className="text-brand-orange font-bold mb-2">Active Elections</h5>
            <h2 className="text-5xl font-bold font-display text-slate-900 leading-tight">Cast Your Vote Today</h2>
          </div>
          <button 
            onClick={() => navigate('/voting')}
            className="flex items-center gap-2 text-brand-orange font-bold hover:gap-3 transition-all"
          >
            View All Elections <MoveRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {elections.map((election) => (
            <motion.div 
              key={election.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={election.image} 
                  alt={election.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  {election.tag}
                </div>
                <div className="absolute top-4 right-4 bg-red-500/90 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  LIVE
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-slate-900 leading-tight group-hover:text-brand-orange transition-colors">
                  {election.title}
                </h3>
                
                <div className="flex items-center gap-4 text-slate-500 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Play className="w-4 h-4 text-brand-orange fill-brand-orange" />
                    {election.ends}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    {election.votes}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-400">Turnout</span>
                    <span>{election.turnout}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${election.turnout}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-brand-orange rounded-full"
                    />
                  </div>
                </div>
                
                <button 
                  onClick={() => navigate('/voting')}
                  className="w-full py-4 border-2 border-slate-900 rounded-full font-bold hover:bg-slate-900 hover:text-white transition-all transform active:scale-95"
                >
                  Vote Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Selectors = () => {
  const navigate = useNavigate();
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row bg-white rounded-[40px] overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100">
        <div className="flex-1 p-16 flex flex-col items-center text-center space-y-8 border-b md:border-b-0 md:border-r border-slate-100">
          <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center">
            <Users className="w-10 h-10 text-brand-orange" />
          </div>
          <h2 className="text-4xl font-bold text-slate-900 font-display">Voter Dashboard</h2>
          <ul className="space-y-4 text-left">
             {[
               "Cast Your Vote Securely",
               "Track Election Results",
               "View Voting History",
               "Get Vote Reminders"
             ].map((text, i) => (
               <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                 <Check className="w-5 h-5 text-brand-orange" />
                 {text}
               </li>
             ))}
          </ul>
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-10 py-4 bg-brand-orange text-white rounded-full font-bold text-lg flex items-center gap-2 hover:bg-orange-600 transition-all hover:scale-105 transform"
          >
            Enter User Panel <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 p-16 flex flex-col items-center text-center space-y-8 bg-slate-50/50">
          <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center">
            <ShieldCheck className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-slate-900 font-display">Admin Control Center</h2>
          <ul className="space-y-4 text-left">
             {[
               "Create & Manage Elections",
               "Monitor Live Results",
               "Verify Voter Credentials",
               "Export Detailed Reports"
             ].map((text, i) => (
               <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                 <Check className="w-5 h-5 text-slate-400" />
                 {text}
               </li>
             ))}
          </ul>
          <button 
            onClick={() => navigate('/admin')}
            className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold text-lg flex items-center gap-2 hover:bg-slate-800 transition-all hover:scale-105 transform"
          >
            Admin Login <MoveRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-slate-400 font-medium mb-4 block">(Trusted by Organizations Worldwide)</span>
          <h2 className="text-6xl font-bold text-brand-dark font-display leading-[0.9] mb-8">
            Powering Democratic <br />
            <span className="text-slate-400">Decisions Since 2020</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-lg leading-relaxed">
            Join thousands of organizations that trust our platform for their critical voting needs. From universities to corporations, we deliver secure and reliable solutions.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {[
            // { value: "500+", label: "Active Elections" },
            // { value: "2.5M+", label: "Verified Voters" },
            // { value: "99.9%", label: "Uptime Reliability" }
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left relative">
              {i > 0 && <div className="hidden md:block absolute -left-6 top-1/2 -translate-y-1/2 w-[1px] h-16 bg-slate-200" />}
              <h3 className="text-7xl font-bold font-display text-brand-orange mb-2">{stat.value}</h3>
              <p className="text-slate-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[40px] overflow-hidden">
            <img 
              src="https://picsum.photos/seed/sarah/800/1000" 
              alt="Gyanesh Kumar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-orange rounded-3xl -z-10 rotate-12" />
        </motion.div>
        
        <div className="space-y-8">
          <div>
            <span className="text-slate-400 font-medium mb-4 block">(Featured Review)</span>
            <h2 className="text-5xl font-bold text-brand-dark font-display leading-[1.1]">
              Transforming How We <br />
              <span className="text-slate-400">Conduct Elections</span>
            </h2>
          </div>
          
          <div className="relative">
             <div className="text-6xl text-brand-orange/20 font-serif absolute -top-8 -left-6">"</div>
             <p className="text-2xl text-slate-700 italic leading-relaxed">
               The platform's security features and real-time analytics have revolutionized our voting process. Setup was seamless, and voter participation increased by 40%.
             </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center text-white text-2xl font-bold">
              S
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-900">— Gyanesh Kumar</h4>
              <p className="text-slate-500 font-medium">Electoral Commission Director</p>
            </div>
          </div>
          
          <div className="flex gap-4 pt-10">
            <button className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center hover:bg-white hover:shadow-lg transition-all">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="w-14 h-14 rounded-full bg-brand-dark text-white flex items-center justify-center hover:bg-slate-800 transition-all shadow-xl shadow-brand-dark/20">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <>
      <Hero />
      <ElectionsSection />
      <Selectors />
      <StatsSection />
      <Testimonials />
    </>
  );
};

export default Home;

import { motion } from 'motion/react';
import { ShieldCheck, Globe, Users, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
           <motion.div 
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             className="space-y-8"
           >
              <h1 className="text-6xl font-bold font-display text-slate-900 leading-[1.1]">Our Mission is to <span className="text-brand-orange">Secure Every Voice</span></h1>
              <p className="text-xl text-slate-500 leading-relaxed max-w-lg">
                We believe that democracy should be accessible, transparent, and unshakeable. VoteSecure was founded with the goal of bringing bank-level security to the voting booth.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                 <div>
                    <h4 className="text-4xl font-bold text-slate-900">2026</h4>
                    <p className="text-slate-500 font-medium">Platform Launched</p>
                 </div>
                 <div>
                    <h4 className="text-4xl font-bold text-slate-900">4</h4>
                    <p className="text-slate-500 font-medium">Enterprise Clients</p>
                 </div>
              </div>
           </motion.div>

           <div className="bg-slate-100 aspect-square rounded-[40px] relative overflow-hidden">
              <img 
                src="https://picsum.photos/seed/team/1000/1000" 
                alt="Our Team" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
           </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pt-24 border-t border-slate-100">
           {[
             { icon: ShieldCheck, title: "Trust First", desc: "Security is baked into every line of code we write." },
             { icon: Globe, title: "Inclusive", desc: "Designed for users of all abilities and backgrounds." },
             { icon: Users, title: "Collabrative", desc: "Built for teams to make better decisions together." },
             { icon: Heart, title: "Dedicated", desc: "Our support team is here for you 24/7." }
           ].map((val, i) => (
             <div key={i} className="space-y-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                   <val.icon className="text-brand-orange w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">{val.title}</h4>
                <p className="text-slate-500">{val.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default About;

import { ShieldCheck, Play, Linkedin, Twitter, Facebook, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerGroups = [
    { 
      title: "Platform", 
      links: [
        { name: "User Panel", path: "/dashboard" },
        { name: "Admin Dashboard", path: "/admin" },
        { name: "Security Features", path: "#" }
      ] 
    },
    { 
      title: "Resources", 
      links: [
        { name: "Documentation", path: "#" },
        { name: "API Access", path: "#" },
        { name: "Support Center", path: "#" }
      ] 
    },
    { 
      title: "Company", 
      links: [
        { name: "About Us", path: "/about" },
        { name: "Careers", path: "#" },
        { name: "Press Kit", path: "#" }
      ] 
    },
    { 
      title: "Legal", 
      links: [
        { name: "Privacy Policy", path: "#" },
        { name: "Terms of Service", path: "#" },
        { name: "Compliance", path: "#" }
      ] 
    }
  ];

  return (
    <footer className="bg-brand-dark text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-20">
          <div className="lg:col-span-2 space-y-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center transform rotate-12">
                <ShieldCheck className="text-white w-6 h-6 -rotate-12" />
              </div>
              <span className="text-2xl font-bold font-display tracking-tight underline-offset-4 decoration-brand-orange underline">VoteSecure</span>
            </Link>
            
            <div className="relative max-w-sm">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 focus:outline-none focus:border-brand-orange transition-all pr-16"
              />
              <button className="absolute right-2 top-2 bottom-2 aspect-square bg-brand-orange rounded-full flex items-center justify-center hover:bg-orange-600 transition-all">
                <Play className="w-4 h-4 text-white fill-white" />
              </button>
            </div>
            
            <h3 className="text-4xl font-serif text-slate-400 italic font-light">
              Democracy in <br />
              Every Click
            </h3>
          </div>
          
          {footerGroups.map((group, i) => (
            <div key={i} className="space-y-6">
              <h4 className="font-bold text-lg">{group.title}</h4>
              <ul className="space-y-4">
                {group.links.map((link, j) => (
                  <li key={j}>
                    {link.path.startsWith('/') ? (
                      <Link to={link.path} className="text-slate-400 hover:text-white transition-all">
                        {link.name}
                      </Link>
                    ) : (
                      <a href={link.path} className="text-slate-400 hover:text-white transition-all">
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 flex items-center gap-1.5 grayscale transition-all hover:grayscale-0 cursor-default">
             &copy; 2026 VoteSecure. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            {[Linkedin, Twitter, Facebook, Github].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all text-slate-400">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          
          <div className="text-slate-500 flex items-center gap-2 text-sm uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 text-brand-orange" />
            Certified Secure Platform
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

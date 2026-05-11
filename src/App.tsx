import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Terminal, Cpu, Database, Network, Code2, Rocket, Cloud, Globe, 
  ShieldCheck,
  ChevronRight, ArrowDown, Mail, Download
} from 'lucide-react';
import { SiGithub } from "react-icons/si"
import { LuLinkedin } from "react-icons/lu";

import BackgroundScene from './three/BackgroundScene';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import ContactForm from './components/ContactForm';
import { personalData } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [booting, setBooting] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // OS Boot Sequence
    const timer = setTimeout(() => setBooting(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!booting) {
      // Reveal sections on scroll
      const sections = document.querySelectorAll('section');
      sections.forEach(section => {
        gsap.fromTo(section, 
          { opacity: 0, y: 50, scale: 0.95 },
          { 
            opacity: 1, y: 0, scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }
  }, [booting]);

  if (booting) {
    return (
      <div className="fixed inset-0 bg-bg-dark flex flex-col items-center justify-center z-[1000] font-mono">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-brand-cyan mb-4 tracking-[0.5em] text-sm"
        >
          INITIALIZING DATAVERSE.OS...
        </motion.div>
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="h-full bg-brand-cyan"
          />
        </div>
        <div className="mt-8 text-white/30 text-[10px] space-y-1 text-center">
          <p>LOAD_CORE_MODULES: SUCCESS</p>
          <p>RENDER_ENGINE_3D: ACTIVE</p>
          <p>DHARMANSHU_IDENTITY_LAYER: BINDING...</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative min-h-screen bg-bg-dark text-white selection:bg-brand-cyan selection:text-black">
      <BackgroundScene />
      <CustomCursor />
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-20">
        <div className="relative z-10 max-w-5xl w-full text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 glass-card border-brand-cyan/20 mb-8 rounded-full"
          >
            <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest">System Status: Active</span>
          </motion.div>

          <h1 className="font-display text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            BUILDING <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-cyan bg-[length:200%_auto] animate-gradient">DIGITAL</span> SYSTEMS
          </h1>

          <p className="max-w-2xl mx-auto text-white/60 text-lg md:text-xl mb-12 font-light">
            I am <span className="text-white font-semibold">Dharmanshu Kashyap</span>. 
            A Computer Science Engineer & MERN Specialist crafting high-bandwidth web experiences.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#projects" className="group relative px-8 py-4 bg-brand-cyan text-black font-bold rounded-lg overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(0,255,245,0.6)]">
              <span className="relative z-10 flex items-center gap-2 uppercase text-sm">
                Explore Clusters <Terminal size={18} />
              </span>
            </a>
            <a href="#contact" className="px-8 py-4 glass-card border-white/10 hover:border-brand-cyan/50 transition-all uppercase text-sm font-medium tracking-wide">
              Initialize Connection
            </a>
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <ArrowDown size={24} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center text-left">
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">IDENTITY_MANIFESTO</h2>
                <div className="w-20 h-1 bg-brand-cyan" />
              </div>
              
              <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                <p>
                  Specializing in the <span className="text-brand-cyan font-mono italic">MERN stack</span>, 
                  I treat every line of code as a architectural decision. Currently pursuing B.Tech in CSE (SVVV),
                  graduating June 2025.
                </p>
                <p>
                  My engineering philosophy is simple: <span className="text-white font-semibold italic underline decoration-brand-magenta">Logic meets Immersive Design</span>. 
                  I bridge the gap between heavy backend complexity and fluid frontend storytelling.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 glass-card">
                  <div className="text-brand-cyan text-2xl font-black mb-1">7.04</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">Engineering CGPA</div>
                </div>
                <div className="p-4 glass-card">
                  <div className="text-brand-cyan text-2xl font-black mb-1">100+</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">Coffee Brackets</div>
                </div>
              </div>
            </div>

            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-brand-cyan/5 rounded-3xl -rotate-6 scale-95 border border-brand-cyan/20" />
              <div className="absolute inset-0 bg-brand-magenta/5 rounded-3xl rotate-3 scale-95 border border-brand-magenta/20" />
              <div className="relative h-full glass-card overflow-hidden flex flex-col p-8 justify-center">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-cyan/20 flex items-center justify-center border border-brand-cyan/50">
                      <Cpu className="text-brand-cyan" />
                    </div>
                    <div>
                      <h4 className="font-bold">Logic Engine</h4>
                      <p className="text-xs text-white/40">C++, JavaScript, REST Architecture</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-magenta/20 flex items-center justify-center border border-brand-magenta/50">
                      <Database className="text-brand-magenta" />
                    </div>
                    <div>
                      <h4 className="font-bold">Data Nucleus</h4>
                      <p className="text-xs text-white/40">MongoDB, Firebase, MySQL</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-green/20 flex items-center justify-center border border-brand-green/50">
                      <Cloud className="text-brand-green" />
                    </div>
                    <div>
                      <h4 className="font-bold">Cloud Deployment</h4>
                      <p className="text-xs text-white/40">IBM Certified Cloud Specialist (98/100)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl font-bold mb-4">DEPLOYMENT_HISTORY</h2>
            <p className="text-white/40 font-mono text-sm uppercase tracking-widest">Professional Logistics</p>
          </div>

          <div className="space-y-12">
            {personalData.experience.map((exp, idx) => (
              <div key={idx} className="relative pl-12 border-l-2 border-brand-cyan/20">
                <div className="absolute top-0 left-[-9px] w-4 h-4 bg-brand-cyan rounded-full shadow-[0_0_15px_rgba(0,255,245,0.8)]" />
                <div className="glass-card p-10 hover:border-brand-cyan/30 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-brand-cyan">{exp.role}</h3>
                      <p className="text-white/60 font-medium">{exp.company}</p>
                    </div>
                    <div className="px-4 py-2 bg-brand-cyan/10 border border-brand-cyan/40 rounded-lg font-mono text-brand-cyan text-sm">
                      {exp.period}
                    </div>
                  </div>
                  <ul className="grid md:grid-cols-2 gap-4">
                    {exp.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-3 text-white/70 text-sm leading-relaxed">
                        <ChevronRight className="text-brand-cyan shrink-0 mt-1" size={14} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="text-left">
              <h2 className="font-display text-4xl font-bold mb-4 uppercase">System_Clusters</h2>
              <p className="text-white/40 font-mono text-sm tracking-[0.3em]">FEATURED_PROJECT_NODES</p>
            </div>
            <p className="max-w-md text-white/50 text-sm italic border-l-2 border-brand-magenta pl-6">
              "Every project is a prototype of a larger vision. Here are the core modules that define my development journey."
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {personalData.projects.map((project, idx) => (
              <ProjectCard key={idx} {...project} />
            ))}
          </div>

          <div className="mt-20 p-8 glass-card border-brand-cyan/10 text-center">
            <p className="text-white/40 font-mono text-xs uppercase tracking-widest mb-4">Scalability Check</p>
            <h4 className="text-xl font-bold mb-2">More clusters are currently in <span className="text-brand-cyan">beta testing</span>.</h4>
            <p className="text-sm text-white/60">Check my GitHub for experimental repository modules.</p>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-3xl mx-auto glass-card p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-cyan to-transparent opacity-50" />
          
          <h2 className="font-display text-4xl font-bold mb-6">HANDSHAKE_PROTOCOL</h2>
          <p className="text-white/60 mb-12">
            Interested in collaborating on a digital infrastructure? Let's initialize a connection.
          </p>

          <div className="mb-12">
            <ContactForm />
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <a href={`mailto:${personalData.contact.email}`} className="flex items-center gap-3 px-6 py-3 glass-card hover:border-brand-cyan transition-all text-brand-cyan group">
              <Mail /> <span>EMAIL_SERVER</span>
            </a>
            <a href={personalData.contact.linkedin} target="_blank" rel="noopener" className="flex items-center gap-3 px-6 py-3 glass-card hover:border-brand-magenta transition-all text-brand-magenta">
              <LuLinkedin /> <span>LINKEDIN_NODE</span>
            </a>
            <a href={personalData.contact.github} target="_blank" rel="noopener" className="flex items-center gap-3 px-6 py-3 glass-card hover:border-brand-green transition-all text-brand-green">
              <SiGithub /> <span>GIT_REPOSITORY</span>
            </a>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col items-center">
            <button className="flex items-center gap-2 group text-white/40 hover:text-white transition-colors">
              <Download size={18} className="group-hover:translate-y-1 transition-transform" />
              <span className="font-mono text-xs tracking-widest">DOWNLOAD_RESUME_SNAPSHOT.PDF</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-cyan/20 rounded flex items-center justify-center border border-brand-cyan/40">
              <Terminal size={14} className="text-brand-cyan" />
            </div>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
              Built with React, R3F, & GSAP | © 2026 Dharmanshu.OS
            </p>
          </div>
          <div className="flex items-center gap-6 text-white/30 text-xs font-mono uppercase">
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-brand-green shadow-[0_0_5px_#AFFF00]" /> LATENCY: 24MS</span>
            <span className="flex items-center gap-1 active:text-brand-cyan transition-colors cursor-pointer select-none">
              <ShieldCheck size={14} /> ENCRYPTED
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X, Mail, ExternalLink, Download, Terminal, Cpu, Database, Network } from 'lucide-react';
import { SiGithub } from "react-icons/si"
import { LuLinkedin } from "react-icons/lu";
import { personalData } from '../data/portfolio';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'System', href: '#hero' },
    { name: 'Identity', href: '#about' },
    { name: 'Core', href: '#skills' },
    { name: 'Clusters', href: '#projects' },
    { name: 'Connect', href: '#contact' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-[500] transition-all duration-300",
        isScrolled ? "bg-bg-dark/80 backdrop-blur-lg border-b border-white/10 py-4" : "py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-cyan/20 rounded-lg flex items-center justify-center border border-brand-cyan/50 group-hover:shadow-[0_0_15px_rgba(0,255,245,0.5)] transition-all">
            <Terminal className="text-brand-cyan w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter hidden sm:block">
            DK<span className="text-brand-cyan">.OS v2.5</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-brand-cyan transition-colors"
            >
              {link.name.toUpperCase()}
            </a>
          ))}
          <a 
            href={personalData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 glass-card hover:bg-brand-cyan/20 transition-all text-white/50 hover:text-brand-cyan"
          >
            <SiGithub size={20} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-bg-dark border-b border-white/10 p-6 md:hidden flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-white/70"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

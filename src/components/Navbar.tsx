import React, { useState } from 'react';
import { Sparkles, Menu, X, ShieldAlert } from 'lucide-react';
import { MMCLogo } from './MMCLogo';

interface NavbarProps {
  onOpenJoinModal: () => void;
  onOpenCheckout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoinModal, onOpenCheckout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: 'Discovery Story', href: '#discovery' },
    { name: "What's Inside", href: '#whats-inside' },
    { name: 'Chat Proof', href: '#proof' },
    { name: 'Instructor', href: '#instructor' },
    { name: 'FAQs', href: '#faqs' },
  ];

  const handleScrollToSection = (sectionId: string) => {
    const targetId = sectionId.startsWith('#') ? sectionId.substring(1) : sectionId;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-obsidian/95 backdrop-blur-lg border-b border-slate-800/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button 
            onClick={() => handleScrollToSection('overview')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <MMCLogo variant="horizontal" />
            <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-wider">
              <ShieldAlert className="w-3 h-3" />
              18+ ONLY
            </span>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleScrollToSection(link.href)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900/80 transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Prominent CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenCheckout}
              className="relative group px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-embergold hover:bg-embergold/90 text-obsidian shadow-lg shadow-embergold/10 hover:shadow-embergold/20 active:scale-[0.99] transition-all duration-150 flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-obsidian animate-pulse" />
              Join Community - ₦47,000
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 text-slate-300 hover:text-white hover:bg-slate-900 rounded-xl transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900/98 border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-embergold flex items-center gap-1.5 border-b border-slate-800 mb-2">
            <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
            Mysterious Psychology (18+ Adult Community)
          </div>

          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleScrollToSection(link.href)}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
            >
              {link.name}
            </button>
          ))}

          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenCheckout();
              }}
              className="w-full py-3.5 px-4 font-black text-center bg-embergold text-obsidian rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-obsidian" />
              Join Mysterious Psychology - ₦47,000
            </button>
          </div>
        </div>
      )}
    </header>
  );
};


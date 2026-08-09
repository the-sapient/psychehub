import React from 'react';
import { ShieldAlert, ArrowUpRight, Lock } from 'lucide-react';
import { MMCLogo } from './MMCLogo';

interface FooterProps {
  onOpenCheckout: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCheckout }) => {
  const handleScrollToSection = (sectionId: string) => {
    const targetId = sectionId.startsWith('#') ? sectionId.substring(1) : sectionId;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-obsidian border-t border-slate-900 text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <MMCLogo variant="horizontal" iconSize="w-9 h-9" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              <strong>Mysterious Psychology</strong> is a psychology learning community for people who want to understand human behavior at a level most people will never reach. Access the core book, 7 unpublished secret books, and lifetime Telegram mentorship.
            </p>
            <div className="flex items-center gap-2 text-xs text-red-400 font-bold uppercase tracking-wider pt-1">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Restricted 18+ Adult Community • Requires Emotional Maturity</span>
            </div>
          </div>

          {/* Direct Section Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
              Community Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleScrollToSection('overview')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  Overview &amp; Core Vision
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('discovery')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  Abia Library Discovery Story
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('whats-inside')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  7 Unpublished Books &amp; Package
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('proof')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  Real WhatsApp Screenshots &amp; Chat Proof
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('faqs')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  Installment &amp; Access FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Quick CTA Box */}
          <div className="md:col-span-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-1.5 text-embergold text-xs font-bold uppercase tracking-wider mb-2 font-mono">
                <Lock className="w-3.5 h-3.5" />
                Lifetime Access • ₦47,000 NGN
              </div>
              <h5 className="text-white font-black text-lg mb-1">
                Mysterious Psychology Membership
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Includes <em>Hack Her Soul Hijack His Brain</em>, 7 unpublished titles, video/audio demonstrations, and lifetime Telegram hub access.
              </p>
            </div>
            <button
              onClick={onOpenCheckout}
              className="w-full py-3 px-4 bg-embergold hover:bg-embergold/90 text-obsidian font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg shadow-embergold/10 text-center flex items-center justify-center gap-1.5"
            >
              <span>Join Mysterious Psychology Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} Mysterious Psychology Community. Founded by MMC.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms &amp; 18+ Disclaimer</span>
            <a href="mailto:mmcsupport123@gmail.com" className="hover:text-slate-400 cursor-pointer">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};


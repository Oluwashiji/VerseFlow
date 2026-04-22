import { Heart, Mail, Twitter, Instagram, Linkedin, Zap } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavigate = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 border-t border-white/5 text-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <button
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-2.5 group mb-5"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ai-blue to-violet flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" fill="white" />
              </div>
              <span className="font-serif text-xl text-white">VerseFlow</span>
            </button>
            <p className="text-sm leading-relaxed mb-5">
              The AI-powered scripture experience for those who want to encounter the Word in a deeper, more meaningful way.
            </p>
            <div className="flex items-center gap-2.5">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:border-ai-blue/40 hover:text-ai-blue transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-white text-sm font-semibold uppercase tracking-wider mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home',    page: 'home' },
                { label: 'About',   page: 'about' },
                { label: 'Contact', page: 'contact' },
              ].map(({ label, page }) => (
                <li key={page}>
                  <button
                    onClick={() => handleNavigate(page)}
                    className="text-sm hover:text-ai-blue transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-sans text-white text-sm font-semibold uppercase tracking-wider mb-5">Resources</h4>
            <ul className="space-y-3">
              {['Scripture Explorer', 'AI Study Guide', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm hover:text-ai-blue transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-white text-sm font-semibold uppercase tracking-wider mb-5">Connect</h4>
            <ul className="space-y-3 mb-6">
              <li>
                <a
                  href="mailto:hello@verseflow.app"
                  className="flex items-center gap-2 text-sm hover:text-ai-blue transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  hello@verseflow.app
                </a>
              </li>
            </ul>
            <div className="p-4 rounded-xl glass">
              <p className="text-xs mb-2 text-white/40">Coming soon to</p>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <span>App Store</span>
                <span className="text-white/20">•</span>
                <span>Google Play</span>
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">© {currentYear} VerseFlow. All rights reserved.</p>
          <p className="text-xs text-white/30 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-violet" fill="currentColor" /> for seekers worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}

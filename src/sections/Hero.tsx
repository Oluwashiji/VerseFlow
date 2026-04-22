import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-fade-in-up');
        });
      },
      { threshold: 0.1 }
    );
    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-ai-blue/10 blur-[120px] animate-blob" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet/12 blur-[100px] animate-blob-slow" />
        <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] rounded-full bg-ai-blue/6 blur-[80px] animate-blob-med" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(51,153,255,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(51,153,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-glow mb-8">
          <Sparkles className="w-4 h-4 text-ai-blue" />
          <span className="text-sm font-medium text-white/80">AI-Powered Scripture Experience</span>
          <span className="w-2 h-2 rounded-full bg-ai-blue animate-pulse-ring" />
        </div>

        {/* Headline */}
        <h1
          className="reveal opacity-0 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="text-white">Let the Word</span>
          <br />
          <span className="text-gradient-blue">Flow Through You</span>
        </h1>

        {/* Subtext */}
        <p
          className="reveal opacity-0 text-lg sm:text-xl text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ animationDelay: '0.2s' }}
        >
          VerseFlow uses advanced AI to help you explore scripture with depth, context, and clarity.
          Ask questions, discover connections, and encounter the Bible like never before.
        </p>

        {/* CTA */}
        <div
          className="reveal opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: '0.3s' }}
        >
          <Button
            onClick={() => onNavigate('contact')}
            size="lg"
            className="bg-gradient-to-r from-ai-blue to-violet hover:opacity-90 text-white font-semibold px-8 py-6 text-base rounded-xl shadow-glow group transition-opacity"
          >
            Join the Waitlist
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            onClick={() => onNavigate('about')}
            variant="outline"
            size="lg"
            className="glass border-glow text-white/80 hover:text-white px-8 py-6 text-base rounded-xl bg-transparent"
          >
            Learn More
          </Button>
        </div>

        {/* Stats */}
        <div
          className="reveal opacity-0 mt-16 pt-10 border-t border-white/8"
          style={{ animationDelay: '0.4s' }}
        >
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: '1,000+', label: 'Waitlist' },
              { value: '66',     label: 'Books Covered' },
              { value: '24/7',   label: 'AI Available' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-serif text-2xl sm:text-3xl text-gradient-bright">{value}</p>
                <p className="text-xs sm:text-sm text-white/40 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border border-white/15 flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 rounded-full bg-ai-blue" />
        </div>
      </div>
    </section>
  );
}

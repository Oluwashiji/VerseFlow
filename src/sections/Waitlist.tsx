import { useState, useRef, useEffect } from 'react';
import { CheckCircle, Loader2, Mail, User, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqlraeo';

interface WaitlistProps {
  onNavigate: (page: string) => void;
}

export function Waitlist({ onNavigate }: WaitlistProps) {
  const [name, setName]             = useState('');
  const [email, setEmail]           = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted]   = useState(false);
  const [error, setError]           = useState('');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-fade-in-up');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim()) { setError('Please fill in all fields'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email'); return; }

    setIsSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
      if (response.ok) {
        setIsSubmitted(true);
        setName('');
        setEmail('');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-ai-blue/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-violet/10 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(51,153,255,0.8) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="reveal opacity-0 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border-glow mb-6">
              <Zap className="w-3.5 h-3.5 text-ai-blue" />
              <span className="text-xs font-semibold text-ai-blue uppercase tracking-wider">Early Access</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">
              Be the First to<br />
              <span className="text-gradient-blue">Flow with the Word</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              VerseFlow is in private beta. Join the waitlist and be among the first to experience AI-powered scripture exploration designed for genuine seekers.
            </p>
            <ul className="space-y-3 text-white/55 text-sm">
              {[
                'Priority early access before public launch',
                'Free premium features for all beta users',
                'Help shape the future of VerseFlow',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 justify-center lg:justify-start">
                  <div className="w-5 h-5 rounded-full bg-ai-blue/15 border border-ai-blue/30 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3 h-3 text-ai-blue" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Form */}
          <div className="reveal opacity-0" style={{ animationDelay: '0.2s' }}>
            <div className="glass-card rounded-2xl p-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="waitlist-name" className="block text-sm font-medium text-white/70 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <Input
                        id="waitlist-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="pl-10 bg-navy-900/60 border-white/10 text-white placeholder:text-white/25 focus:border-ai-blue/50 focus:ring-0 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="waitlist-email" className="block text-sm font-medium text-white/70 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <Input
                        id="waitlist-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="pl-10 bg-navy-900/60 border-white/10 text-white placeholder:text-white/25 focus:border-ai-blue/50 focus:ring-0 rounded-xl"
                      />
                    </div>
                  </div>

                  {error && <p className="text-sm text-red-400">{error}</p>}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-ai-blue to-violet hover:opacity-90 text-white font-semibold py-6 rounded-xl group transition-opacity shadow-glow"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        Joining...
                      </>
                    ) : (
                      <>
                        Join the Waitlist
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-white/25 text-center">
                    We respect your privacy. No spam, ever.
                  </p>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ai-blue/20 to-violet/20 border border-ai-blue/30 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-8 h-8 text-ai-blue" />
                  </div>
                  <h3 className="font-serif text-xl text-white mb-2">You're on the list!</h3>
                  <p className="text-white/45 text-sm mb-6">
                    We'll reach out as soon as VerseFlow is ready for you.
                  </p>
                  <Button
                    onClick={() => onNavigate('home')}
                    className="glass border-glow text-white/70 hover:text-white bg-transparent"
                  >
                    Back to Home
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

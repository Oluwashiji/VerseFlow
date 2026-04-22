import { useState, useRef, useEffect } from 'react';
import { CheckCircle, Loader2, Mail, User, MessageSquare, Send, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqlraeo';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-fade-in-up');
        });
      },
      { threshold: 0.1 }
    );
    const elements = pageRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please fill in your name and email'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address'); return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          ...(formData.message.trim() ? { message: formData.message } : {}),
        }),
      });
      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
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
    <div ref={pageRef} className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 -right-32 w-96 h-96 bg-ai-blue/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 -left-32 w-64 h-64 bg-violet/8 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="reveal opacity-0">
            <span className="inline-block text-xs font-semibold text-ai-blue uppercase tracking-widest mb-4">
              Get Early Access
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-white mb-4">
              Join the <span className="text-gradient-blue">VerseFlow</span> Waitlist
            </h1>
            <p className="text-lg text-white/50 max-w-xl mx-auto">
              Be among the first to experience AI-powered scripture exploration. Sign up below or send us a message.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 lg:py-20 bg-navy-950/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal opacity-0 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left — Info */}
            <div>
              <h2 className="font-serif text-2xl text-white mb-5">We'd Love to Hear From You</h2>
              <p className="text-white/50 leading-relaxed mb-8">
                Whether you have questions, want to partner with us, or just want to say hello — we're here. Fill out the form and we'll get back to you promptly.
              </p>

              <div className="space-y-5 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl glass border-glow flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-ai-blue" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white mb-1 text-sm">Email Us</h3>
                    <a href="mailto:hello@verseflow.app" className="text-white/45 hover:text-ai-blue transition-colors text-sm">
                      hello@verseflow.app
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl glass border-glow flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 text-violet" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white mb-1 text-sm">Response Time</h3>
                    <p className="text-white/45 text-sm">We typically respond within 24–48 hours</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/8">
                <p className="text-sm text-white/35 mb-4">Follow for updates</p>
                <div className="flex gap-3">
                  {[
                    { label: 'X / Twitter', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                    { label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
                    { label: 'LinkedIn', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href="#"
                      aria-label={social.label}
                      className="w-10 h-10 rounded-xl glass border-glow flex items-center justify-center text-white/45 hover:text-ai-blue transition-all"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d={social.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="reveal opacity-0" style={{ animationDelay: '0.2s' }}>
              <div className="glass-card rounded-2xl p-8">
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white/65 mb-2">Full Name *</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <Input
                          id="name" name="name" type="text"
                          value={formData.name} onChange={handleChange}
                          placeholder="Your name"
                          className="pl-10 bg-navy-900/60 border-white/10 text-white placeholder:text-white/25 focus:border-ai-blue/50 focus:ring-0 rounded-xl"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white/65 mb-2">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <Input
                          id="email" name="email" type="email"
                          value={formData.email} onChange={handleChange}
                          placeholder="you@example.com"
                          className="pl-10 bg-navy-900/60 border-white/10 text-white placeholder:text-white/25 focus:border-ai-blue/50 focus:ring-0 rounded-xl"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-white/65 mb-2">Message (Optional)</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                        <Textarea
                          id="message" name="message"
                          value={formData.message} onChange={handleChange}
                          placeholder="Tell us what you're excited about, or ask us anything..."
                          className="pl-10 min-h-[110px] bg-navy-900/60 border-white/10 text-white placeholder:text-white/25 focus:border-ai-blue/50 focus:ring-0 rounded-xl resize-none"
                        />
                      </div>
                    </div>
                    {error && <p className="text-sm text-red-400">{error}</p>}
                    <Button
                      type="submit" disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-ai-blue to-violet hover:opacity-90 text-white font-semibold py-6 rounded-xl group transition-opacity shadow-glow"
                    >
                      {isSubmitting ? (
                        <><Loader2 className="mr-2 w-4 h-4 animate-spin" />Sending...</>
                      ) : (
                        <><Zap className="mr-2 w-4 h-4" fill="white" />Join the Waitlist<Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                      )}
                    </Button>
                    <p className="text-xs text-white/25 text-center">
                      By joining, you agree to receive VerseFlow updates. Unsubscribe anytime.
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ai-blue/20 to-violet/20 border border-ai-blue/30 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="w-8 h-8 text-ai-blue" />
                    </div>
                    <h3 className="font-serif text-xl text-white mb-2">You're on the list!</h3>
                    <p className="text-white/45 text-sm mb-6">We'll be in touch when VerseFlow is ready for you.</p>
                    <Button
                      onClick={() => { setIsSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
                      className="glass border-glow text-white/60 hover:text-white bg-transparent"
                    >
                      Submit Another Response
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

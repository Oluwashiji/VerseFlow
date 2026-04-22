import { useEffect, useRef } from 'react';
import { BookOpen, Globe, Heart, Lightbulb, Target, Users, Zap } from 'lucide-react';

const values = [
  {
    icon: BookOpen,
    title: 'Scripture-First',
    description: 'Every response is grounded in the Word — with verse references, context, and theological accuracy at the core.',
    color: 'text-ai-blue',
    bg: 'bg-ai-blue/10 border border-ai-blue/20',
  },
  {
    icon: Lightbulb,
    title: 'Radically Accessible',
    description: 'Complex theology distilled into clear, approachable language — for the curious newcomer and the seasoned scholar alike.',
    color: 'text-violet',
    bg: 'bg-violet/10 border border-violet/20',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Designed with the global church in mind — meeting believers where they are, in language that resonates.',
    color: 'text-ai-blue',
    bg: 'bg-ai-blue/10 border border-ai-blue/20',
  },
  {
    icon: Heart,
    title: 'Faith-Honoring',
    description: 'Built to deepen your relationship with God — never to replace prayer, community, or the Holy Spirit.',
    color: 'text-violet',
    bg: 'bg-violet/10 border border-violet/20',
  },
  {
    icon: Users,
    title: 'Community-Shaped',
    description: 'VerseFlow is built with and for believers — shaped by real feedback from real people pursuing real faith.',
    color: 'text-ai-blue',
    bg: 'bg-ai-blue/10 border border-ai-blue/20',
  },
  {
    icon: Target,
    title: 'Growth-Oriented',
    description: 'Every interaction is designed to bring you one step deeper — into understanding, into the text, into God.',
    color: 'text-violet',
    bg: 'bg-violet/10 border border-violet/20',
  },
];

export function About() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-fade-in-up');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    const elements = pageRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef} className="pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] bg-ai-blue/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 -left-32 w-[400px] h-[400px] bg-violet/8 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="reveal opacity-0">
            <span className="inline-block text-xs font-semibold text-ai-blue uppercase tracking-widest mb-4">
              About VerseFlow
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
              A New Way to<br />
              <span className="text-gradient-blue">Encounter Scripture</span>
            </h1>
            <p className="text-xl text-white/50 leading-relaxed max-w-2xl mx-auto">
              To make deep, transformative Bible study accessible to every believer — fusing the eternal wisdom of scripture with the precision of modern AI.
            </p>
          </div>
        </div>
      </section>

      {/* What is VerseFlow */}
      <section className="py-20 lg:py-32 bg-navy-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal opacity-0 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-white mb-6">What is VerseFlow?</h2>
              <div className="space-y-4 text-white/55 leading-relaxed">
                <p>
                  VerseFlow is an AI-powered scripture experience for believers who want to go deeper. We exist at the intersection of ancient wisdom and modern intelligence — making the richness of scripture flow to you, not away from you.
                </p>
                <p>
                  We believe technology should serve faith. VerseFlow is your companion, not your replacement — a tool that asks better questions with you, surfaces hidden connections, and draws you closer to the living Word.
                </p>
                <p>
                  Whether you're a first-time reader, a theology student, or a pastor seeking new dimensions of the text, VerseFlow meets you exactly where you are.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl glass-card flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-ai-blue to-violet flex items-center justify-center mx-auto mb-6 shadow-glow animate-float">
                    <Zap className="w-12 h-12 text-white" fill="white" />
                  </div>
                  <p className="font-serif text-xl text-white/80 mb-2 italic">
                    "Your word is a lamp to my feet and a light to my path."
                  </p>
                  <p className="text-white/35 text-sm">— Psalm 119:105</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-ai-blue/15 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-violet/15 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal opacity-0 text-center mb-16">
            <span className="inline-block text-xs font-semibold text-violet uppercase tracking-widest mb-4">
              Our Values
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">What We Stand For</h2>
            <p className="text-lg text-white/45 max-w-xl mx-auto">
              These principles guide every line of code and every design decision at VerseFlow.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="reveal opacity-0 hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="glass-card rounded-2xl p-6 h-full">
                  <div className={`w-12 h-12 rounded-xl ${value.bg} flex items-center justify-center mb-4`}>
                    <value.icon className={`w-6 h-6 ${value.color}`} />
                  </div>
                  <h3 className="font-serif text-lg text-white mb-2">{value.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-20 lg:py-28 relative overflow-hidden bg-navy-950/70">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-ai-blue/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-violet/10 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="reveal opacity-0">
            <span className="inline-block text-xs font-semibold text-ai-blue uppercase tracking-widest mb-4">
              Built for the World
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-6">
              Scripture Without Barriers
            </h2>
            <p className="text-lg text-white/50 leading-relaxed max-w-2xl mx-auto mb-12">
              Billions of people read the Bible daily. VerseFlow is designed to bring richer understanding to every single one of them — regardless of background, tradition, or theological training.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { stat: '2B+',   label: 'Christians Worldwide' },
                { stat: '66',    label: 'Books Covered' },
                { stat: '1,000+', label: 'Waitlist Members' },
                { stat: '24/7',  label: 'AI Availability' },
              ].map(({ stat, label }) => (
                <div key={label} className="text-center glass-card rounded-xl p-4">
                  <p className="font-serif text-3xl text-gradient-blue mb-1">{stat}</p>
                  <p className="text-xs text-white/40">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Note */}
      <section className="py-20 lg:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="reveal opacity-0">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-ai-blue/20 to-violet/20 border border-ai-blue/20 flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-violet" fill="currentColor" />
            </div>
            <h2 className="font-serif text-3xl text-white mb-6">Built with Love for the Body</h2>
            <p className="text-white/50 leading-relaxed mb-6">
              VerseFlow was born from a simple conviction: the Bible deserves more than keyword search. As AI matured, we saw an opportunity to let it serve the deepest human longing — to know God and His Word more fully.
            </p>
            <p className="text-white/50 leading-relaxed">
              This isn't about replacing devotion, community, or the Spirit's guidance. It's about removing the friction between a seeker and a sacred text. We're just getting started — and we're honored to walk this journey with you.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

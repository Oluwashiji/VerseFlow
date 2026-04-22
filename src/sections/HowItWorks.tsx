import { useEffect, useRef } from 'react';
import { MessageCircle, BookOpen, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: MessageCircle,
    step: '01',
    title: 'Ask Freely',
    description:
      'Type any question about scripture, theology, or biblical history. VerseFlow understands context and nuance — no rigid search terms needed.',
    gradient: 'from-ai-blue/20 to-ai-blue/5',
    iconBg: 'bg-ai-blue/15 border border-ai-blue/25',
    iconColor: 'text-ai-blue',
  },
  {
    icon: BookOpen,
    step: '02',
    title: 'Flow Through Context',
    description:
      'Receive contextually rich answers grounded in scripture. VerseFlow traces themes, cross-references, and historical backdrop automatically.',
    gradient: 'from-violet/20 to-violet/5',
    iconBg: 'bg-violet/15 border border-violet/25',
    iconColor: 'text-violet',
  },
  {
    icon: TrendingUp,
    step: '03',
    title: 'Grow Deeper',
    description:
      'Build a living understanding of the Bible as VerseFlow connects patterns across the Old and New Testaments — passage by passage.',
    gradient: 'from-ai-blue/15 to-violet/15',
    iconBg: 'bg-gradient-to-br from-ai-blue/15 to-violet/15 border border-white/10',
    iconColor: 'text-gradient-blue',
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-fade-in-up');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 relative overflow-hidden bg-navy-950/60">
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-ai-blue/6 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet/8 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="reveal opacity-0 text-center mb-16 lg:mb-20">
          <span className="inline-block text-xs font-semibold text-ai-blue uppercase tracking-widest mb-4">
            How It Works
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Three Steps to Sacred Clarity
          </h2>
          <p className="text-lg text-white/45 max-w-2xl mx-auto">
            VerseFlow removes the friction between you and deeper understanding of God's Word.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="reveal opacity-0 group hover-lift"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="glass-card rounded-2xl p-8 h-full relative overflow-hidden">
                {/* Subtle bg gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-40 rounded-2xl`} />

                <div className="relative z-10">
                  {/* Step number */}
                  <div className="text-7xl font-serif text-white/4 absolute top-4 right-5 leading-none">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl ${step.iconBg} flex items-center justify-center mb-6`}>
                    <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                  </div>

                  <h3 className="font-serif text-xl text-white mb-3">{step.title}</h3>
                  <p className="text-white/50 leading-relaxed text-sm">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="reveal opacity-0 mt-16 text-center" style={{ animationDelay: '0.5s' }}>
          <p className="text-white/35 text-sm mb-2">Begin your journey today.</p>
          <p className="font-serif text-xl text-white/70">
            Join thousands discovering scripture with new eyes.
          </p>
        </div>
      </div>
    </section>
  );
}

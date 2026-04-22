import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Bible Study Leader',
    text: "VerseFlow changed how I prepare for weekly study. I can trace themes across the entire Bible in minutes — something that used to take hours.",
    stars: 5,
  },
  {
    name: 'James O.',
    role: 'Seminary Student',
    text: "The contextual depth is remarkable. VerseFlow doesn't just quote verses — it connects them to history, culture, and broader biblical narrative.",
    stars: 5,
  },
  {
    name: 'Priya K.',
    role: 'New Believer',
    text: "As someone new to faith, the Bible felt overwhelming. VerseFlow made it feel approachable. My questions actually get answered in plain language.",
    stars: 5,
  },
];

export function Testimonials() {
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

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-violet/8 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-ai-blue/6 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="reveal opacity-0 text-center mb-14">
          <span className="inline-block text-xs font-semibold text-violet uppercase tracking-widest mb-4">
            Early Access Voices
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">
            Seekers Are Already Flowing
          </h2>
          <p className="text-white/45 max-w-xl mx-auto">
            Beta users are experiencing the Bible in a whole new dimension.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="reveal opacity-0 hover-lift"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="glass-card rounded-2xl p-6 h-full">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-ai-blue fill-current" />
                  ))}
                </div>
                <p className="text-white/65 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-ai-blue to-violet flex items-center justify-center text-white text-sm font-semibold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

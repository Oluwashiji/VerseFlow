import { Hero }         from '@/sections/Hero';
import { AIDemo }       from '@/sections/AIDemo';
import { HowItWorks }   from '@/sections/HowItWorks';
import { Testimonials } from '@/sections/Testimonials';
import { Waitlist }     from '@/sections/Waitlist';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <main>
      <Hero         onNavigate={onNavigate} />
      <AIDemo />
      <HowItWorks />
      <Testimonials />
      <Waitlist     onNavigate={onNavigate} />
    </main>
  );
}

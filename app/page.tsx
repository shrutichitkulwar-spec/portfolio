import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Journey } from '@/components/Journey';
import { Gallery } from '@/components/Gallery';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background">
      <AnimatedBackground />

      <div className="relative z-20">
        <Header />
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Gallery />
        <Contact />
      </div>
    </div>
  );
}

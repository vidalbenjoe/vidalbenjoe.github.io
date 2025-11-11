import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <footer className="bg-gray-900 dark:bg-black text-white py-8 text-center">
        <p className="text-gray-400">
          2026 Portfolio. Build by Benjoe Vidal using Next.js
        </p>
      </footer>
    </main>
  );
}

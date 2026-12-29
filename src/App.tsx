import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import Hero from './sections/Hero';

// Below-the-fold sections load lazily so first paint stays fast.
const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Roadmap = lazy(() => import('./sections/Roadmap'));
const Projects = lazy(() => import('./sections/Projects'));
const Contact = lazy(() => import('./sections/Contact'));
const Faq = lazy(() => import('./sections/Faq'));

// Single-page portfolio: sections + anchor navigation.
// No router on purpose — one page, faster load, no 404/redirect config needed
// on Netlify/Vercel. Add react-router-dom later only if separate pages appear.
export default function App() {
  return (
    <div className="min-h-screen bg-ink">
      <Navbar />
      <main>
        <ErrorBoundary>
          <Hero />
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={null}>
            <About />
            <Skills />
            <Roadmap />
            <Projects />
            <Faq />
            <Contact />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}

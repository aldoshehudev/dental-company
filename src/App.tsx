import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Hero from './components/Hero';
import IntroSection from './components/IntroSection';
import Services from './components/Services';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white antialiased">
        <Header />
        <main className="overflow-hidden">
          <Hero />
          <IntroSection />
          <Services />
          <Gallery />
          <About />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
      <Analytics />
    </LanguageProvider>
  );
}

export default App;

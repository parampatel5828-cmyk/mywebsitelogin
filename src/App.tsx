import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('Both');

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenContact = (serviceType: string = 'Both') => {
    setSelectedService(serviceType);
    scrollTo('#contact');
  };

  return (
    <div className="min-h-screen bg-[#040507] text-[#f4f0e8] flex flex-col selection:bg-blue-500/30 selection:text-[#f4f0e8]">
      <Navbar onOpenContact={handleOpenContact} />

      <main className="flex-1">
        <Hero
          onExploreServices={() => scrollTo('#services')}
          onStartConversation={() => handleOpenContact('Both')}
        />

        <Introduction />

        <Services onSelectService={(serviceType) => handleOpenContact(serviceType)} />

        <Process />

        <Contact initialService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}

export default App;

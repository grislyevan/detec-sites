import { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ControlGap } from './components/ControlGap';
import { HowItWorks } from './components/HowItWorks';
import { MockDashboard } from './components/MockDashboard';
import { CapabilityClasses } from './components/CapabilityClasses';
import { DetectionShowsWork } from './components/DetectionShowsWork';
import { GovernProportionally } from './components/GovernProportionally';
import { Waitlist } from './components/Waitlist';
import { Footer } from './components/Footer';
import { useKonamiEgg } from './hooks/useKonamiEgg';
import './App.css';

function App() {
  const [toast, setToast] = useState(null);
  const [rainbow, setRainbow] = useState(false);

  const showToast = useCallback((message) => {
    setToast(message);
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, []);

  useKonamiEgg(() => {
    showToast('Agent detected. You found the secret.');
    setRainbow(true);
  });

  useEffect(() => {
    if (rainbow) {
      document.body.classList.add('whimsy-rainbow-mode');
      const t = setTimeout(() => {
        setRainbow(false);
        document.body.classList.remove('whimsy-rainbow-mode');
      }, 8000);
      return () => clearTimeout(t);
    }
  }, [rainbow]);

  return (
    <>
      <div id="top" />
      {toast && <div className="easter-toast" role="status">{toast}</div>}
      <Header />
      <main>
        <Hero />
        <ControlGap />
        <HowItWorks />
        <MockDashboard />
        <CapabilityClasses />
        <DetectionShowsWork />
        <GovernProportionally />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}

export default App;

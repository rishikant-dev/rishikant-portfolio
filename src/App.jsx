import { useState } from 'react';
import About from './components/About';
import Career from './components/Career';
import Contact from './components/Contact';
import Cursor from './components/Cursor';
import Landing from './components/Landing';
import Loading from './components/Loading';
import Navbar from './components/Navbar';
import SocialIcons from './components/SocialIcons';
import TechStack from './components/TechStack';
import WhatIDo from './components/WhatIDo';
import Work from './components/Work';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0b080c] text-[#eae5ec] selection:bg-[#c2a4ff]/30 selection:text-white">
      <Loading onComplete={() => setLoaded(true)} />
      <Cursor />
      <Navbar />
      <SocialIcons />

      <main className={`transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-90'}`}>
        <Landing />
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <TechStack />
        <Contact />
      </main>
    </div>
  );
}

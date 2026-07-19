import React from 'react';
import { F1DataProvider } from '../context/F1DataContext';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { TelemetryBackground } from '../components/TelemetryBackground';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { BackToTopButton } from '../components/BackToTopButton';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

// Sections
import { LiveStats } from '../sections/LiveStats';
import { About } from '../sections/About';
import { Family } from '../sections/Family';
import { Interests } from '../sections/Interests';
import { History } from '../sections/History';
import { Gallery } from '../sections/Gallery';

export const Dashboard = () => {
  const activeSection = useScrollSpy(['stats', 'about', 'family', 'interests', 'history', 'gallery'], 150);

  return (
    <F1DataProvider>
      <div className="relative min-h-screen bg-brand-dark overflow-x-hidden">
        {/* Animated Background */}
        <TelemetryBackground />

        {/* Global Components */}
        <ScrollProgressBar />
        <Navbar activeSection={activeSection} />
        <BackToTopButton />

        {/* Page Content */}
        <main className="relative z-10">
          <LiveStats />
          <About />
          <Family />
          <Interests />
          <History />
          <Gallery />
        </main>

        <Footer />
      </div>
    </F1DataProvider>
  );
};

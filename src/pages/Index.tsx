import React, { useState, useEffect } from 'react';
import { SolarSystem, planets, sun } from '@/components/SolarSystem';
import PlanetCard from '@/components/PlanetCard';
import PlanetSlider from '@/components/PlanetSlider';
import TeamSection from '@/components/TeamSection';

const Index: React.FC = () => {
  const [selectedBody, setSelectedBody] = useState(0); // 0 for sun, 1+ for planets

  // All celestial bodies (sun + planets)
  const allBodies = [sun, ...planets];
  const bodyNames = ['Sun', ...planets.map(p => p.name)];

  const handlePrevious = () => {
    setSelectedBody((prev) => (prev === 0 ? allBodies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedBody((prev) => (prev === allBodies.length - 1 ? 0 : prev + 1));
  };

  const handleBodySelect = (index: number) => {
    setSelectedBody(index);
  };

  // Auto-advance every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative py-8 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Solar System
            <span className="text-space-glow ml-2">Explorer</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Embark on an interactive journey through our solar system and discover 
            the fascinating worlds that orbit our sun
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-16">
        {/* Solar System Visualization */}
        <section className="px-4 mb-8">
          <div className="container mx-auto max-w-6xl">
            <SolarSystem 
              selectedBody={selectedBody}
              onBodySelect={handleBodySelect}
            />
          </div>
        </section>

        {/* Planet Slider Controls */}
        <section className="px-4 mb-8">
          <div className="container mx-auto max-w-4xl">
            <PlanetSlider
              currentIndex={selectedBody}
              totalBodies={allBodies.length}
              onPrevious={handlePrevious}
              onNext={handleNext}
              bodyNames={bodyNames}
            />
          </div>
        </section>

        {/* Planet Information Card */}
        <section className="px-4 mb-16">
          <div className="container mx-auto max-w-4xl">
            <PlanetCard
              name={allBodies[selectedBody].name}
              facts={allBodies[selectedBody].facts}
              isActive={true}
            />
          </div>
        </section>

        {/* Fun Facts Section */}
        <section className="px-4 mb-16">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Fascinating Space Facts
              </h2>
              <p className="text-muted-foreground text-lg">
                Discover amazing facts about our cosmic neighborhood
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card-elegant p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-space-glow to-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-space-deep">☀️</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Solar Power</h3>
                <p className="text-muted-foreground text-sm">
                  The Sun produces enough energy in one second to power human civilization for 500,000 years.
                </p>
              </div>

              <div className="card-elegant p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">🌍</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Goldilocks Zone</h3>
                <p className="text-muted-foreground text-sm">
                  Earth sits in the perfect distance from the Sun where liquid water can exist on the surface.
                </p>
              </div>

              <div className="card-elegant p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">🪐</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Cosmic Scale</h3>
                <p className="text-muted-foreground text-sm">
                  If Earth were the size of a marble, the Sun would be a sphere 2.7 meters in diameter.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Team Section */}
      <TeamSection />

      {/* Footer */}
      <footer className="bg-space-deep text-space-light py-8 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-sm opacity-80">
            © 2024 Solar System Explorer. Created with passion for space exploration.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
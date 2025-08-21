import React, { useState } from 'react';

interface Planet {
  name: string;
  size: number;
  orbitRadius: number;
  color: string;
  animationClass: string;
  facts: {
    diameter: string;
    distance: string;
    dayLength: string;
    yearLength: string;
    interestingFact: string;
  };
}

const planets: Planet[] = [
  {
    name: 'Mercury',
    size: 8,
    orbitRadius: 100,
    color: 'bg-gradient-to-br from-gray-400 to-gray-600',
    animationClass: 'animate-orbit-mercury',
    facts: {
      diameter: '4,879 km',
      distance: '57.9 million km from Sun',
      dayLength: '59 Earth days',
      yearLength: '88 Earth days',
      interestingFact: 'Mercury has the most extreme temperature variations in our solar system.'
    }
  },
  {
    name: 'Venus',
    size: 12,
    orbitRadius: 130,
    color: 'bg-gradient-to-br from-yellow-300 to-orange-400',
    animationClass: 'animate-orbit-venus',
    facts: {
      diameter: '12,104 km',
      distance: '108.2 million km from Sun',
      dayLength: '243 Earth days',
      yearLength: '225 Earth days',
      interestingFact: 'Venus spins backwards compared to most other planets.'
    }
  },
  {
    name: 'Earth',
    size: 14,
    orbitRadius: 160,
    color: 'bg-gradient-to-br from-blue-400 to-green-400',
    animationClass: 'animate-orbit-earth',
    facts: {
      diameter: '12,756 km',
      distance: '149.6 million km from Sun',
      dayLength: '24 hours',
      yearLength: '365.25 days',
      interestingFact: 'Earth is the only known planet with life and liquid water on its surface.'
    }
  },
  {
    name: 'Mars',
    size: 10,
    orbitRadius: 190,
    color: 'bg-gradient-to-br from-red-400 to-red-600',
    animationClass: 'animate-orbit-mars',
    facts: {
      diameter: '6,792 km',
      distance: '227.9 million km from Sun',
      dayLength: '24.6 hours',
      yearLength: '687 Earth days',
      interestingFact: 'Mars has the largest volcano in the solar system - Olympus Mons.'
    }
  },
  {
    name: 'Jupiter',
    size: 32,
    orbitRadius: 250,
    color: 'bg-gradient-to-br from-orange-300 to-yellow-600',
    animationClass: 'animate-orbit-jupiter',
    facts: {
      diameter: '142,984 km',
      distance: '778.5 million km from Sun',
      dayLength: '9.9 hours',
      yearLength: '11.8 Earth years',
      interestingFact: 'Jupiter is so massive it could contain all other planets combined.'
    }
  },
  {
    name: 'Saturn',
    size: 28,
    orbitRadius: 290,
    color: 'bg-gradient-to-br from-yellow-200 to-yellow-500',
    animationClass: 'animate-orbit-saturn',
    facts: {
      diameter: '120,536 km',
      distance: '1.4 billion km from Sun',
      dayLength: '10.7 hours',
      yearLength: '29.4 Earth years',
      interestingFact: 'Saturn is less dense than water and has the most spectacular ring system.'
    }
  },
  {
    name: 'Uranus',
    size: 20,
    orbitRadius: 330,
    color: 'bg-gradient-to-br from-cyan-300 to-blue-500',
    animationClass: 'animate-orbit-uranus',
    facts: {
      diameter: '51,118 km',
      distance: '2.9 billion km from Sun',
      dayLength: '17.2 hours',
      yearLength: '84 Earth years',
      interestingFact: 'Uranus rotates on its side, making it unique among planets.'
    }
  },
  {
    name: 'Neptune',
    size: 18,
    orbitRadius: 370,
    color: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    animationClass: 'animate-orbit-neptune',
    facts: {
      diameter: '49,528 km',
      distance: '4.5 billion km from Sun',
      dayLength: '16.1 hours',
      yearLength: '164.8 Earth years',
      interestingFact: 'Neptune has the strongest winds in the solar system, up to 2,100 km/h.'
    }
  }
];

const sun = {
  name: 'Sun',
  facts: {
    diameter: '1,392,700 km',
    distance: 'Center of our solar system',
    dayLength: '25 days (at equator)',
    yearLength: '230 million years (galactic orbit)',
    interestingFact: 'The Sun contains 99.86% of all the mass in our solar system.'
  }
};

interface SolarSystemProps {
  selectedBody: number;
  onBodySelect: (index: number) => void;
}

const SolarSystem: React.FC<SolarSystemProps> = ({ selectedBody, onBodySelect }) => {
  return (
    <div className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background space gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-space-deep via-space-dark to-space-medium opacity-90 rounded-3xl"></div>
      
      {/* Stars background */}
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 100 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Orbital paths */}
      {planets.map((planet, index) => (
        <div
          key={`orbit-${index}`}
          className="orbit-path"
          style={{
            width: `${planet.orbitRadius * 2}px`,
            height: `${planet.orbitRadius * 2}px`,
          }}
        />
      ))}

      {/* Sun */}
      <div
        className={`sun absolute w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 cursor-pointer transition-all duration-300 hover:scale-110 z-20 ${
          selectedBody === 0 ? 'scale-125 ring-4 ring-space-glow' : ''
        }`}
        onClick={() => onBodySelect(0)}
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* Planets */}
      {planets.map((planet, index) => (
        <div
          key={planet.name}
          className={`absolute ${planet.animationClass}`}
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            animationDuration: `${20 + index * 10}s`
          }}
        >
          <div
            className={`planet ${planet.color} cursor-pointer transition-all duration-300 hover:scale-125 ${
              selectedBody === index + 1 ? 'scale-150 ring-4 ring-space-planet-glow' : ''
            }`}
            style={{
              width: `${planet.size}px`,
              height: `${planet.size}px`,
            }}
            onClick={() => onBodySelect(index + 1)}
          />
        </div>
      ))}

      {/* Planet labels */}
      <div className="absolute bottom-4 left-4 text-space-light text-sm opacity-60">
        Click on celestial bodies to learn more
      </div>
    </div>
  );
};

export { SolarSystem, planets, sun };
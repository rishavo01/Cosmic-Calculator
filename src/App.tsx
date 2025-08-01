import React, { useState, useEffect } from 'react';
import { Rocket, Globe, Calendar, Weight, Info, RotateCcw, Sparkles } from 'lucide-react';

interface Planet {
  name: string;
  gravity: number; // relative to Earth
  orbitalPeriod: number; // in Earth days
  color: string;
  gradient: string;
  size: number; // relative size for visualization
  distance: string; // from sun
  facts: string[];
}

const planets: Planet[] = [
  {
    name: 'Mercury',
    gravity: 0.378,
    orbitalPeriod: 88,
    color: '#8C7853',
    gradient: 'from-gray-400 to-yellow-600',
    size: 0.4,
    distance: '57.9 million km',
    facts: ['Closest to the Sun', 'No atmosphere', 'Extreme temperature variations']
  },
  {
    name: 'Venus',
    gravity: 0.907,
    orbitalPeriod: 225,
    color: '#FFC649',
    gradient: 'from-orange-300 to-yellow-500',
    size: 0.95,
    distance: '108.2 million km',
    facts: ['Hottest planet', 'Thick toxic atmosphere', 'Rotates backwards']
  },
  {
    name: 'Earth',
    gravity: 1.0,
    orbitalPeriod: 365.25,
    color: '#6B93D6',
    gradient: 'from-blue-400 to-green-500',
    size: 1.0,
    distance: '149.6 million km',
    facts: ['Our home planet', 'Perfect for life', '71% covered by water']
  },
  {
    name: 'Mars',
    gravity: 0.377,
    orbitalPeriod: 687,
    color: '#CD5C5C',
    gradient: 'from-red-400 to-orange-600',
    size: 0.53,
    distance: '227.9 million km',
    facts: ['The Red Planet', 'Has polar ice caps', 'Largest volcano in solar system']
  },
  {
    name: 'Jupiter',
    gravity: 2.36,
    orbitalPeriod: 4333,
    color: '#D8CA9D',
    gradient: 'from-yellow-300 to-orange-400',
    size: 2.5,
    distance: '778.5 million km',
    facts: ['Largest planet', 'Gas giant', 'Has over 80 moons']
  },
  {
    name: 'Saturn',
    gravity: 0.916,
    orbitalPeriod: 10759,
    color: '#FAD5A5',
    gradient: 'from-yellow-200 to-amber-400',
    size: 2.1,
    distance: '1.43 billion km',
    facts: ['Famous for its rings', 'Less dense than water', 'Has 146 known moons']
  },
  {
    name: 'Uranus',
    gravity: 0.889,
    orbitalPeriod: 30687,
    color: '#4FD0E7',
    gradient: 'from-cyan-300 to-blue-400',
    size: 1.6,
    distance: '2.87 billion km',
    facts: ['Tilted on its side', 'Ice giant', 'Has faint rings']
  },
  {
    name: 'Neptune',
    gravity: 1.13,
    orbitalPeriod: 60190,
    color: '#4B70DD',
    gradient: 'from-blue-500 to-indigo-600',
    size: 1.5,
    distance: '4.50 billion km',
    facts: ['Windiest planet', 'Deep blue color', 'Takes 165 Earth years to orbit Sun']
  }
];

function App() {
  const [earthAge, setEarthAge] = useState<number>(25);
  const [earthWeight, setEarthWeight] = useState<number>(70);
  const [selectedPlanet, setSelectedPlanet] = useState<Planet>(planets[2]); // Earth
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const [animationEnabled, setAnimationEnabled] = useState<boolean>(true);

  const calculatePlanetAge = (planet: Planet): number => {
    return (earthAge * 365.25) / planet.orbitalPeriod;
  };

  const calculatePlanetWeight = (planet: Planet): number => {
    return earthWeight * planet.gravity;
  };

  const resetValues = () => {
    setEarthAge(25);
    setEarthWeight(70);
    setSelectedPlanet(planets[2]);
  };

  const formatAge = (age: number): string => {
    if (age < 1) {
      const days = Math.round(age * 365.25);
      return `${days} days`;
    } else if (age < 0.1) {
      const weeks = Math.round(age * 52.18);
      return `${weeks} weeks`;
    } else {
      return `${age.toFixed(2)} years`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Stars Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-white rounded-full ${animationEnabled ? 'animate-pulse' : ''}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="relative z-10 bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Cosmic Calculator</h1>
                <p className="text-purple-200">Discover your age and weight across the solar system</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setAnimationEnabled(!animationEnabled)}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors backdrop-blur-sm"
              >
                <Sparkles className={`w-5 h-5 ${animationEnabled ? 'text-yellow-300' : 'text-gray-400'}`} />
              </button>
              <button
                onClick={() => setShowInfo(!showInfo)}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors backdrop-blur-sm"
              >
                <Info className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Info Panel */}
        {showInfo && (
          <div className="mb-8 bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">How It Works</h3>
            <div className="grid md:grid-cols-2 gap-6 text-purple-100">
              <div>
                <h4 className="font-semibold text-purple-300 mb-2">Age Calculation</h4>
                <p className="text-sm mb-3">
                  Your age on other planets depends on how long it takes that planet to orbit the Sun.
                  A "year" on Mars is 687 Earth days, so you'd be younger in Martian years!
                </p>
                <div className="bg-purple-900/50 p-3 rounded-lg text-xs">
                  <strong>Formula:</strong> Planet Age = (Earth Age × 365.25) ÷ Planet's Orbital Period
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-purple-300 mb-2">Weight Calculation</h4>
                <p className="text-sm mb-3">
                  Your weight changes based on each planet's gravitational pull. Jupiter's strong gravity
                  would make you much heavier, while Mars' weak gravity would make you lighter!
                </p>
                <div className="bg-purple-900/50 p-3 rounded-lg text-xs">
                  <strong>Formula:</strong> Planet Weight = Earth Weight × Planet's Gravity
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Controls */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white flex items-center">
                  <Globe className="w-5 h-5 mr-2" />
                  Earth Data
                </h2>
                <button
                  onClick={resetValues}
                  className="text-purple-300 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Age Input */}
              <div className="mb-6">
                <label className="block text-purple-200 text-sm font-medium mb-3">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Your Age on Earth
                </label>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={earthAge}
                    onChange={(e) => setEarthAge(parseInt(e.target.value))}
                    className="w-full h-2 bg-purple-800 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex items-center space-x-3">
                    <input
                      type="number"
                      value={earthAge}
                      onChange={(e) => setEarthAge(parseInt(e.target.value) || 0)}
                      className="flex-1 bg-black/50 border border-purple-500/50 rounded-lg px-3 py-2 text-white text-center"
                      min="1"
                      max="100"
                    />
                    <span className="text-purple-200 text-sm">years</span>
                  </div>
                </div>
              </div>

              {/* Weight Input */}
              <div>
                <label className="block text-purple-200 text-sm font-medium mb-3">
                  <Weight className="w-4 h-4 inline mr-2" />
                  Your Weight on Earth
                </label>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="30"
                    max="200"
                    value={earthWeight}
                    onChange={(e) => setEarthWeight(parseInt(e.target.value))}
                    className="w-full h-2 bg-purple-800 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex items-center space-x-3">
                    <input
                      type="number"
                      value={earthWeight}
                      onChange={(e) => setEarthWeight(parseInt(e.target.value) || 0)}
                      className="flex-1 bg-black/50 border border-purple-500/50 rounded-lg px-3 py-2 text-white text-center"
                      min="30"
                      max="200"
                    />
                    <span className="text-purple-200 text-sm">kg</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Selected Planet Info */}
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Planet Facts</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div 
                    className={`w-8 h-8 rounded-full bg-gradient-to-r ${selectedPlanet.gradient}`}
                  />
                  <div>
                    <div className="text-white font-medium">{selectedPlanet.name}</div>
                    <div className="text-purple-300 text-sm">{selectedPlanet.distance} from Sun</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  {selectedPlanet.facts.map((fact, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-purple-200">{fact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Planet Selection */}
          <div className="lg:col-span-2">
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/20 mb-6">
              <h2 className="text-xl font-semibold text-white mb-6">Select a Planet</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {planets.map((planet) => (
                  <button
                    key={planet.name}
                    onClick={() => setSelectedPlanet(planet)}
                    className={`p-4 rounded-xl transition-all duration-300 ${
                      selectedPlanet.name === planet.name
                        ? 'bg-white/20 border-2 border-white/50 scale-105'
                        : 'bg-white/5 border border-white/20 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex flex-col items-center space-y-3">
                      <div
                        className={`rounded-full bg-gradient-to-r ${planet.gradient} ${animationEnabled ? 'animate-pulse' : ''}`}
                        style={{
                          width: `${40 + planet.size * 20}px`,
                          height: `${40 + planet.size * 20}px`,
                        }}
                      />
                      <div className="text-center">
                        <div className="text-white font-medium text-sm">{planet.name}</div>
                        <div className="text-purple-300 text-xs">
                          {planet.gravity.toFixed(2)}g
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Results Display */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Age Results */}
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-blue-400" />
                  Your Age on {selectedPlanet.name}
                </h3>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">
                    {formatAge(calculatePlanetAge(selectedPlanet))}
                  </div>
                  <div className="text-purple-200 text-sm mb-4">
                    vs {earthAge} years on Earth
                  </div>
                  <div className="bg-blue-900/30 rounded-lg p-3 text-xs text-blue-200">
                    <div>Orbital Period: {selectedPlanet.orbitalPeriod.toLocaleString()} Earth days</div>
                    <div className="mt-1">
                      Age Factor: {(365.25 / selectedPlanet.orbitalPeriod).toFixed(3)}x
                    </div>
                  </div>
                </div>
              </div>

              {/* Weight Results */}
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Weight className="w-5 h-5 mr-2 text-green-400" />
                  Your Weight on {selectedPlanet.name}
                </h3>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-400 mb-2">
                    {calculatePlanetWeight(selectedPlanet).toFixed(1)} kg
                  </div>
                  <div className="text-purple-200 text-sm mb-4">
                    vs {earthWeight} kg on Earth
                  </div>
                  <div className="bg-green-900/30 rounded-lg p-3 text-xs text-green-200">
                    <div>Surface Gravity: {selectedPlanet.gravity.toFixed(3)}g</div>
                    <div className="mt-1">
                      Weight Factor: {selectedPlanet.gravity.toFixed(3)}x Earth gravity
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Chart */}
            <div className="mt-6 bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Comparison</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {planets.slice(0, 4).map((planet) => (
                  <div key={planet.name} className="text-center p-3 bg-white/5 rounded-lg">
                    <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${planet.gradient} mx-auto mb-2`} />
                    <div className="text-white text-sm font-medium">{planet.name}</div>
                    <div className="text-xs text-purple-300 mt-1">
                      Age: {formatAge(calculatePlanetAge(planet))}
                    </div>
                    <div className="text-xs text-purple-300">
                      Weight: {calculatePlanetWeight(planet).toFixed(0)}kg
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: linear-gradient(45deg, #8b5cf6, #ec4899);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: linear-gradient(45deg, #8b5cf6, #ec4899);
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
        }
      `}</style>
    </div>
  );
}

export default App;
import React from 'react';
import { MAX_FLOORS } from '../constants';
import { StickmanIcon } from './icons';
import { Theme, SimulationState } from '../types';

interface SimulationAreaProps {
  floor: number;
  stickmanTop: number;
  airbagScale: number;
  fallDuration: number;
  theme: Theme;
  simulationState: SimulationState;
}

// A simple car component for visual flair
const Car: React.FC<{ color: string; animationDuration: string; animationDelay?: string; direction?: 'ltr' | 'rtl' }> = ({ color, animationDuration, animationDelay = '0s', direction = 'ltr' }) => {
    const animationClass = direction === 'ltr' ? 'car-animation-ltr' : 'car-animation-rtl';
    return (
        <div 
            className={`absolute bottom-[15px] w-16 h-8 rounded-t-lg z-10 ${animationClass}`}
            style={{ 
                backgroundColor: color, 
                animationDuration, 
                animationDelay,
            }}
        >
            <div className="absolute -bottom-1 left-2 w-4 h-4 bg-gray-800 rounded-full"></div>
            <div className="absolute -bottom-1 right-2 w-4 h-4 bg-gray-800 rounded-full"></div>
        </div>
    );
};

// A simple decorative building component
const SideBuilding: React.FC<{ position: 'left' | 'right' }> = ({ position }) => {
    return (
        <div className={`absolute bottom-[60px] w-1/4 h-[70%] bg-[var(--side-building-bg)] z-0 ${position === 'left' ? 'left-4' : 'right-4'} transition-all duration-500`}>
            {/* Windows */}
            {[...Array(8)].map((_, i) => (
                <div key={i} className={`absolute bg-[var(--side-window-bg)]/50 w-8 h-8 rounded transition-all duration-500`} style={{
                    top: `${10 + Math.floor(i / 2) * 20}%`,
                    left: `${20 + (i % 2) * 40}%`
                }}></div>
            ))}
        </div>
    );
};


const SimulationArea: React.FC<SimulationAreaProps> = ({ floor, stickmanTop, airbagScale, fallDuration, theme, simulationState }) => {
  const floors = [...Array(MAX_FLOORS)].map((_, i) => MAX_FLOORS - i);
  const STREET_HEIGHT_PX = 60;

  return (
    <div className="relative w-full lg:w-2/3 h-[600px] bg-gradient-to-b from-[var(--sim-bg-start)] to-[var(--sim-bg-end)] rounded-2xl shadow-xl overflow-hidden p-4 flex justify-center items-end transition-all duration-500">
      {/* Starfield for Night/Dusk Theme */}
      {(theme === 'night' || theme === 'dusk') && (
        <>
            <div className="stars"></div>
            <div className="stars2"></div>
            <div className="stars3"></div>
        </>
      )}

      {/* Scenery */}
      <SideBuilding position="left" />
      <SideBuilding position="right" />
      
      {/* Main Building */}
      <div 
        className="absolute w-1/2 bg-[var(--building-main-bg)] border-x-4 border-[var(--building-border)] z-10 transition-all duration-500"
        style={{ bottom: STREET_HEIGHT_PX, height: `calc(100% - ${STREET_HEIGHT_PX}px)`}}
      >
        {/* Ground Floor */}
        <div className="absolute bottom-0 w-full h-[10%] bg-gray-500 flex items-center justify-center">
            <div className="w-1/4 h-2/3 bg-gray-700 rounded-t-lg"></div>
        </div>
        
        {/* Floors */}
        {floors.map((floorNum) => (
          <div
            key={floorNum}
            className="absolute w-full border-b-4 border-[var(--building-border)] transition-all duration-500"
            style={{ bottom: `${(floorNum - 1) * 18 + 10}%`, height: '18%' }}
          >
            {/* Window */}
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-1/4 h-1/2 bg-[var(--window-bg)] border-2 border-gray-500 rounded transition-all duration-500"></div>
            
            {/* Balcony */}
            <div className="absolute bottom-0 left-1/4 w-1/2 h-1 bg-gray-500"></div>
            <div className="absolute bottom-0 left-1/4 w-1 h-4 bg-gray-500"></div>
            <div className="absolute bottom-0 right-1/4 w-1 h-4 bg-gray-500"></div>
          </div>
        ))}
      </div>
      
      {/* Stickman */}
      <div
        className={`absolute z-20 ${simulationState === SimulationState.Idle ? 'animate-idle-bob' : ''}`}
        style={{
          top: `${stickmanTop}%`,
          left: 'calc(50% - 15px)',
          width: '30px',
          height: '50px',
          transition: `top ${fallDuration}s linear`,
        }}
      >
        <StickmanIcon className="w-full h-full text-[var(--stickman-color)] transition-all duration-500" />
      </div>

      {/* Street and cars */}
      <div 
        className="absolute bottom-0 left-0 w-full bg-[var(--street-bg)] transition-all duration-500"
        style={{ height: STREET_HEIGHT_PX }}
      >
        {theme === 'synthwave' && <div className="synthwave-grid"></div>}
        
        {/* Road markings */}
        {theme !== 'synthwave' && (
            <div className="absolute top-1/2 -translate-y-1/2 w-full h-1 flex justify-around">
                {[...Array(10)].map((_, i) => <div key={i} className="w-8 h-full bg-yellow-400/80"></div>)}
            </div>
        )}
        <Car color="#ef4444" animationDuration="8s" />
        <Car color="#3b82f6" animationDuration="12s" animationDelay="4s" direction="rtl"/>
      </div>
      
      {/* Airbag System */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 w-24 h-12 flex flex-col items-center justify-end z-20"
        style={{ bottom: STREET_HEIGHT_PX }}
      >
        <div className="w-full h-1 bg-gray-600 rounded"></div>
        <div
          className="w-20 h-20 bg-blue-500 rounded-full origin-bottom"
          style={{
            transform: `scale(${airbagScale})`,
            transition: 'transform 0.8s ease-out',
          }}
        ></div>
        <div className="w-full h-1 bg-gray-600 rounded"></div>
        <div className="text-xs text-white mt-1 bg-black/50 px-1 rounded backdrop-blur-sm">Airbag</div>
      </div>
    </div>
  );
};

export default SimulationArea;
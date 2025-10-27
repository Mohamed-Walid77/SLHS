import React from 'react';
import { SimulationState, Theme } from '../types';
import { MAX_FLOORS } from '../constants';
import { CheckCircleIcon, XCircleIcon, PlayIcon, RefreshCwIcon, Volume2Icon, VolumeXIcon } from './icons';

interface ControlPanelProps {
  floor: number;
  setFloor: (floor: number) => void;
  weight: number;
  setWeight: (weight: number) => void;
  startSimulation: () => void;
  resetSimulation: () => void;
  simulationState: SimulationState;
  fallTime: number;
  fallSpeed: number;
  inflationTime: number | null;
  summary: string;
  fallFeedback: string;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  impactForce: number;
  gForce: number;
  isSoundOn: boolean;
  setIsSoundOn: (isOn: boolean) => void;
}

const themes: Theme[] = ['day', 'night', 'dusk', 'synthwave'];

const ThemeSwitcher: React.FC<{ theme: Theme; setTheme: (theme: Theme) => void; disabled: boolean; }> = ({ theme, setTheme, disabled }) => (
    <div className="flex rounded-md shadow-sm" role="group">
        {themes.map((t, index) => {
            const isFirst = index === 0;
            const isLast = index === themes.length - 1;
            const positionClasses = isFirst ? 'rounded-l-lg' : isLast ? 'rounded-r-lg' : '';
            const borderClasses = isFirst ? 'border' : 'border-t border-b border-r';

            return (
                <button
                    key={t}
                    type="button"
                    onClick={() => setTheme(t)}
                    disabled={disabled}
                    className={`px-3 py-2 text-sm font-medium capitalize transition-all duration-300 ${positionClasses} ${borderClasses} ${
                        theme === t
                            ? 'bg-[var(--accent-color)] text-[var(--accent-text)] border-[var(--accent-color)]'
                            : 'bg-transparent text-[var(--text-secondary)] border-[var(--border-color)] hover:bg-[var(--tab-inactive-hover-bg)]'
                    }`}
                >
                    {t}
                </button>
            );
        })}
    </div>
);


const ControlPanel: React.FC<ControlPanelProps> = ({
  floor,
  setFloor,
  weight,
  setWeight,
  startSimulation,
  resetSimulation,
  simulationState,
  fallTime,
  fallSpeed,
  inflationTime,
  summary,
  fallFeedback,
  theme,
  setTheme,
  impactForce,
  gForce,
  isSoundOn,
  setIsSoundOn
}) => {
  const isRunning = simulationState === SimulationState.Falling;
  const isFinished = simulationState === SimulationState.Safe || simulationState === SimulationState.Unsafe;

  const resultColors = {
      [SimulationState.Safe]: 'bg-[var(--result-safe-bg)] text-[var(--result-safe-text)]',
      [SimulationState.Unsafe]: 'bg-[var(--result-unsafe-bg)] text-[var(--result-unsafe-text)]',
      [SimulationState.Idle]: 'bg-[var(--result-idle-bg)] text-[var(--result-idle-text)]',
      [SimulationState.Falling]: 'bg-[var(--result-idle-bg)] text-[var(--result-idle-text)]',
  }

  return (
    <div className="w-full lg:w-1/3 bg-[var(--panel-bg)] backdrop-blur-md p-6 rounded-2xl shadow-xl flex flex-col space-y-4 transition-all duration-500">
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] transition-all duration-500 shrink-0">Control Panel</h2>
        <div className="flex items-center gap-2">
            <button
                onClick={() => setIsSoundOn(!isSoundOn)}
                title={isSoundOn ? 'Mute Sounds' : 'Unmute Sounds'}
                className="p-2 rounded-full text-[var(--text-secondary)] hover:bg-[var(--tab-inactive-hover-bg)] transition-colors"
            >
                {isSoundOn ? <Volume2Icon className="w-5 h-5" /> : <VolumeXIcon className="w-5 h-5" />}
            </button>
            <ThemeSwitcher theme={theme} setTheme={setTheme} disabled={isRunning} />
        </div>
      </div>

      {/* Inputs */}
      <div className="space-y-4">
        <div>
          <label htmlFor="floor" className="block text-sm font-medium text-[var(--text-muted)] transition-all duration-500">Select Floor</label>
          <select
            id="floor"
            value={floor}
            onChange={(e) => setFloor(Number(e.target.value))}
            disabled={isRunning}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-[var(--tab-content-bg)] text-[var(--text-primary)] border-[var(--border-color)] focus:outline-none focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] sm:text-sm rounded-md disabled:bg-gray-200 transition-all duration-500"
          >
            {[...Array(MAX_FLOORS)].map((_, i) => (
              <option key={i + 1} value={i + 1}>Floor {i + 1}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-[var(--text-muted)] transition-all duration-500">Person Weight (kg)</label>
          <input
            type="number"
            id="weight"
            value={weight}
            onChange={(e) => setWeight(Math.max(1, Number(e.target.value)))}
            disabled={isRunning}
            className="mt-1 block w-full pl-3 pr-3 py-2 text-base bg-[var(--tab-content-bg)] text-[var(--text-primary)] border-[var(--border-color)] focus:outline-none focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] sm:text-sm rounded-md disabled:bg-gray-200 transition-all duration-500"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={startSimulation}
          disabled={isRunning}
          className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-[var(--button-text)] bg-[var(--button-start-bg)] hover:bg-[var(--button-start-hover-bg)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200"
        >
          <PlayIcon className="w-5 h-5 mr-2" />
          Start Simulation
        </button>
        <button
          onClick={resetSimulation}
          className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-[var(--border-color)] text-base font-medium rounded-md shadow-sm text-[var(--button-reset-text)] bg-[var(--button-reset-bg)] hover:bg-[var(--button-reset-hover-bg)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent-color)] transition-all duration-200"
        >
          <RefreshCwIcon className="w-5 h-5 mr-2" />
          Reset
        </button>
      </div>

      {/* Live Feedback */}
      {isRunning && fallFeedback && (
        <div className="text-center py-2 bg-[var(--card-bg)] rounded-md transition-all duration-300 animate-pulse">
          <p className="font-semibold text-[var(--text-secondary)]">{fallFeedback}</p>
        </div>
      )}

      {/* Indicators */}
      <div className="pt-4 border-t border-[var(--border-color)] space-y-3 transition-all duration-500">
        <h3 className="text-lg font-semibold text-[var(--text-secondary)] text-center transition-all duration-500">Results & Physics</h3>
        <div className="flex justify-between items-center bg-[var(--card-bg)] p-2 rounded-md transition-all duration-500">
          <div>
            <span className="font-medium text-[var(--text-muted)] transition-all duration-500">Fall Time:</span>
            <p className="text-xs text-[var(--text-muted)]/80 transition-all duration-500" aria-label="Formula: time equals square root of 2 times distance over gravity">t = √(2d/g)</p>
          </div>
          <span className="font-bold text-[var(--text-primary)] transition-all duration-500">{fallTime > 0 ? `${fallTime.toFixed(2)} s` : '-'}</span>
        </div>
        <div className="flex justify-between items-center bg-[var(--card-bg)] p-2 rounded-md transition-all duration-500">
          <div>
            <span className="font-medium text-[var(--text-muted)] transition-all duration-500">Impact Speed:</span>
            <p className="text-xs text-[var(--text-muted)]/80 transition-all duration-500" aria-label="Formula: velocity equals gravity times time">v = g * t</p>
          </div>
          <span className="font-bold text-[var(--text-primary)] transition-all duration-500">{fallTime > 0 ? `${fallSpeed.toFixed(2)} m/s` : '-'}</span>
        </div>
        <div className="flex justify-between items-center bg-[var(--card-bg)] p-2 rounded-md transition-all duration-500">
          <div>
            <span className="font-medium text-[var(--text-muted)] transition-all duration-500">Impact Force:</span>
            <p className="text-xs text-[var(--text-muted)]/80 transition-all duration-500" aria-label="Formula: Force equals half mass times velocity squared, over distance">F = (½mv²)/d</p>
          </div>
          <span className="font-bold text-[var(--text-primary)] transition-all duration-500">
            {impactForce > 0 && impactForce !== Infinity
              ? `${(impactForce / 1000).toFixed(1)} kN`
              : simulationState === SimulationState.Unsafe
              ? 'Unsurvivable'
              : '-'}
          </span>
        </div>
         <div className="flex justify-between items-center bg-[var(--card-bg)] p-2 rounded-md transition-all duration-500">
          <div>
            <span className="font-medium text-[var(--text-muted)] transition-all duration-500">Peak G-Force:</span>
            <p className="text-xs text-[var(--text-muted)]/80 transition-all duration-500" aria-label="Formula: g-force equals velocity squared over 2 times distance times gravity">g = v² / (2dg)</p>
          </div>
          <span className="font-bold text-[var(--text-primary)] transition-all duration-500">
            {gForce > 0 && gForce !== Infinity
              ? `${gForce.toFixed(1)} Gs`
              : simulationState === SimulationState.Unsafe
              ? 'Lethal'
              : '-'}
          </span>
        </div>
        <div
          key={simulationState}
          className={`flex flex-col items-center justify-center p-3 rounded-md transition-all duration-500 ${resultColors[simulationState]} ${isFinished ? 'animate-pop-in' : ''}`}>
          <span className="font-bold text-lg">Safety Result</span>
          {simulationState === SimulationState.Safe && <CheckCircleIcon className="w-8 h-8 mt-1" />}
          {simulationState === SimulationState.Unsafe && <XCircleIcon className="w-8 h-8 mt-1" />}
          <span className="capitalize mt-1">{simulationState}</span>
        </div>
      </div>
      
      {/* Summary */}
      {summary && (
        <div className="pt-4 border-t border-[var(--border-color)] transition-all duration-500">
           <p className="text-center text-sm text-[var(--text-muted)] bg-[var(--card-bg)] p-3 rounded-md transition-all duration-500">{summary}</p>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
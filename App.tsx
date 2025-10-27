import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SimulationArea from './components/SimulationArea';
import ControlPanel from './components/ControlPanel';
import InfoTabs from './components/InfoTabs';
import { SimulationState, Theme } from './types';
import { GRAVITY, FLOOR_HEIGHT_METERS, INFLATION_DURATION_SECONDS, DETECTION_LAG_SECONDS, AIRBAG_STOPPING_DISTANCE_METERS, MAX_SURVIVABLE_G_FORCE } from './constants';
import { playSound } from './utils/sounds';

const App: React.FC = () => {
    const [floor, setFloor] = useState(1);
    const [weight, setWeight] = useState(70);
    const [simulationState, setSimulationState] = useState<SimulationState>(SimulationState.Idle);
    const [theme, setTheme] = useState<Theme>('day');
    const [isSoundOn, setIsSoundOn] = useState(true);
    
    // Position and animation states
    const [stickmanTop, setStickmanTop] = useState(0); // in percentage
    const [airbagScale, setAirbagScale] = useState(0);
    const [fallDuration, setFallDuration] = useState(0);

    // Results states
    const [fallTime, setFallTime] = useState(0);
    const [fallSpeed, setFallSpeed] = useState(0);
    const [inflationTime, setInflationTime] = useState<number | null>(null);
    const [summary, setSummary] = useState('');
    const [fallFeedback, setFallFeedback] = useState('');
    const [impactForce, setImpactForce] = useState(0);
    const [gForce, setGForce] = useState(0);

    const getInitialStickmanTop = useCallback((floor: number): number => {
        // Constants for visualization
        const SIMULATION_HEIGHT = 600; // px
        const STREET_HEIGHT = 60; // px
        const BUILDING_HEIGHT = SIMULATION_HEIGHT - STREET_HEIGHT;

        // Balcony bottom position relative to building bottom
        const balconyBottomFromBuildingBottom = ((floor - 1) * 0.18 + 0.10) * BUILDING_HEIGHT;
        
        // Total bottom position from container bottom
        const stickmanBottom = STREET_HEIGHT + balconyBottomFromBuildingBottom;

        // Convert to 'top' percentage for CSS
        const stickmanTopPx = SIMULATION_HEIGHT - stickmanBottom;
        return (stickmanTopPx / SIMULATION_HEIGHT) * 100;
    }, []);
    
    // Stickman lands on the airbag, which is ~80px high on the 60px street
    const groundPosition = ((600 - 60 - 80) / 600) * 100;

    useEffect(() => {
        if (simulationState === SimulationState.Idle) {
            setStickmanTop(getInitialStickmanTop(floor));
        }
    }, [floor, simulationState, getInitialStickmanTop]);

    const resetSimulation = useCallback(() => {
        setSimulationState(SimulationState.Idle);
        setAirbagScale(0);
        setFallDuration(0);
        setFallSpeed(0);
        setFallTime(0);
        setInflationTime(null);
        setSummary('');
        setFallFeedback('');
        setImpactForce(0);
        setGForce(0);
        setStickmanTop(getInitialStickmanTop(floor));
    }, [floor, getInitialStickmanTop]);

    const startSimulation = () => {
        if (simulationState !== SimulationState.Idle) return;

        resetSimulation();
        // Use a timeout to ensure state is reset before starting
        setTimeout(() => {
            setSimulationState(SimulationState.Falling);
            if (isSoundOn) playSound('fall');

            const fallHeightMeters = floor * FLOOR_HEIGHT_METERS;
            const duration = Math.sqrt((2 * fallHeightMeters) / GRAVITY);
            setFallDuration(duration);
            setFallTime(duration);
            
            // Trigger animations
            setStickmanTop(groundPosition);
            setTimeout(() => {
                setAirbagScale(1);
                if (isSoundOn) playSound('inflate');
                setInflationTime(INFLATION_DURATION_SECONDS);
                setFallFeedback('System engaged, airbag inflating...');
            }, DETECTION_LAG_SECONDS * 1000);

            // Final results after fall completes
            setTimeout(() => {
                const finalSpeed = GRAVITY * duration;
                setFallSpeed(finalSpeed);
                
                const timeForInflation = duration - DETECTION_LAG_SECONDS;
                const inflationProgress = Math.min(1, Math.max(0, timeForInflation / INFLATION_DURATION_SECONDS));
                const effectiveStoppingDistance = AIRBAG_STOPPING_DISTANCE_METERS * inflationProgress;

                let force = 0;
                let gForceValue = 0;

                if (effectiveStoppingDistance > 0) {
                    const kineticEnergy = 0.5 * weight * Math.pow(finalSpeed, 2);
                    force = kineticEnergy / effectiveStoppingDistance;
                    const deceleration = force / weight;
                    gForceValue = deceleration / GRAVITY;
                } else {
                    force = Infinity;
                    gForceValue = Infinity;
                }
                
                setImpactForce(force);
                setGForce(gForceValue);

                const isSafe = gForceValue < MAX_SURVIVABLE_G_FORCE;
                setSimulationState(isSafe ? SimulationState.Safe : SimulationState.Unsafe);
                
                if (isSoundOn) {
                  playSound(isSafe ? 'safe' : 'unsafe');
                }

                let summaryText = `Fell from ${fallHeightMeters.toFixed(1)}m, impacting at ${finalSpeed.toFixed(1)} m/s. The system had ${duration.toFixed(2)}s to respond. `;
                if (inflationProgress <= 0) {
                    summaryText += `The airbag had no time to inflate. The landing was unsurvivable.`;
                } else {
                    summaryText += `The airbag inflated to ${Math.round(inflationProgress * 100)}% capacity, resulting in a peak impact of ${gForceValue.toFixed(1)} Gs. `;
                    if (isSafe) {
                        summaryText += `The landing was survivable, as this is below the ${MAX_SURVIVABLE_G_FORCE}G threshold.`;
                    } else {
                        summaryText += `The landing was unsafe, as this exceeds the survivable limit of ${MAX_SURVIVABLE_G_FORCE}G.`;
                    }
                }
                setSummary(summaryText);

            }, duration * 1000);
        }, 100);
    };

    return (
        <div data-theme={theme} className="min-h-screen bg-[var(--main-bg)] font-sans p-4 md:p-8 transition-all duration-500">
            <div className="max-w-7xl mx-auto flex flex-col items-center space-y-8">
                <Header />

                <main className="w-full flex flex-col lg:flex-row gap-8">
                    <SimulationArea 
                        floor={floor} 
                        stickmanTop={stickmanTop}
                        airbagScale={airbagScale}
                        fallDuration={fallDuration}
                        theme={theme}
                        simulationState={simulationState}
                    />
                    <ControlPanel
                        floor={floor}
                        setFloor={(f) => { if (simulationState === SimulationState.Idle) setFloor(f); }}
                        weight={weight}
                        setWeight={setWeight}
                        startSimulation={startSimulation}
                        resetSimulation={resetSimulation}
                        simulationState={simulationState}
                        fallTime={fallTime}
                        fallSpeed={fallSpeed}
                        inflationTime={inflationTime}
                        summary={summary}
                        fallFeedback={fallFeedback}
                        theme={theme}
                        setTheme={setTheme}
                        impactForce={impactForce}
                        gForce={gForce}
                        isSoundOn={isSoundOn}
                        setIsSoundOn={setIsSoundOn}
                    />
                </main>

                <InfoTabs />
            </div>
        </div>
    );
};

export default App;
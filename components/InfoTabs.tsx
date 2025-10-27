import React, { useState } from 'react';
import { InfoTab } from '../types';

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => {
    const baseClasses = "px-4 py-2 text-sm md:text-base font-semibold rounded-t-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent-color)]";
    const activeClasses = "bg-[var(--tab-active-bg)] text-[var(--tab-active-text)] border-b-2 border-[var(--accent-color)]";
    const inactiveClasses = "bg-[var(--tab-inactive-bg)] text-[var(--tab-inactive-text)] hover:bg-[var(--tab-inactive-hover-bg)]";
    return (
        <button onClick={onClick} className={`${baseClasses} ${active ? activeClasses : inactiveClasses}`}>
            {children}
        </button>
    );
};

const materials = [
    { name: "Arduino Uno", description: "The brain of the system, processing sensor data and controlling the pump.", imgId: 1018 },
    { name: "Ultrasonic/Accelerometer Sensor", description: "Detects the sudden change in motion indicating a fall.", imgId: 25 },
    { name: "Air Pump", description: "Rapidly inflates the air cushion upon receiving a signal.", imgId: 1060 },
    { name: "Solenoid Valve", description: "An electromechanical valve that controls the airflow from the pump.", imgId: 585 },
    { name: "Air Cushion", description: "A durable, flexible balloon that absorbs the impact of the fall.", imgId: 219 },
    { name: "Air Tank (Optional)", description: "Stores compressed air for even faster inflation.", imgId: 367 },
];

const howItWorksSteps = [
    { title: "1. Fall Detected", description: "The sensor detects a rapid downward acceleration, identifying a fall." },
    { title: "2. System Activated", description: "The Arduino processes the signal and instantly activates the air pump and opens the solenoid valve." },
    { title: "3. Cushion Inflates", description: "The high-powered pump inflates the air cushion in under a second." },
    { title: "4. Impact Absorbed", description: "The fully inflated cushion provides a safe landing, absorbing the kinetic energy and preventing injury." },
];

const physicsPrinciples = [
    { title: "1. Gravity & Free Fall", description: "Everything is pulled towards the Earth by gravity, causing objects to accelerate at 9.81 m/s². This means for every second of free fall, an object's speed increases. We use this constant to calculate how long the fall will take." },
    { title: "2. Velocity & Kinetic Energy", description: "As the person falls, their speed (velocity) increases. This builds up kinetic energy—the energy of motion. The longer the fall, the higher the velocity and the more kinetic energy the airbag needs to absorb upon impact." },
    { title: "3. Impact Force & Absorption", description: "To land safely, all kinetic energy must be absorbed. The airbag does this by applying a stopping force over a distance (as the cushion compresses). By increasing the stopping distance, the airbag dramatically reduces the force experienced by the person." },
    { title: "4. A Race Against Time", description: "The simulation's core challenge is time. The system must detect the fall and fully inflate the cushion before the person reaches the ground. If the fall time is shorter than the system's response time, the landing is unsafe." },
];

const circuitComponents = [
    { name: "Arduino Uno", description: "Processes sensor input and controls output.", imgId: 1018 },
    { name: "Sensor", description: "Detects the initial fall.", imgId: 25 },
    { name: "Relay Module", description: "Allows the Arduino to switch the high-power pump.", imgId: 1079 },
    { name: "Solenoid & Pump", description: "The deployment mechanism for the cushion.", imgId: 585 },
];

const InfoTabs: React.FC = () => {
    const [activeTab, setActiveTab] = useState<InfoTab>(InfoTab.About);

    const renderContent = () => {
        switch (activeTab) {
            case InfoTab.About:
                return <p className="text-[var(--text-muted)] transition-all duration-500">The Safe-Landing from heights System is an innovative system designed to prevent injuries from falls from heights. It uses an Arduino-controlled sensor to detect when a person is falling and rapidly deploys a large air cushion to break their fall safely. This simulation demonstrates the system's effectiveness at different heights.</p>;
            case InfoTab.Materials:
                return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {materials.map(material => (
                            <div key={material.name} className="bg-[var(--card-bg)] rounded-lg p-4 shadow-md text-center transition-all duration-500">
                                <img src={`https://picsum.photos/seed/${material.imgId}/200/150`} alt={material.name} className="w-full h-32 object-cover rounded-md mb-3" />
                                <h4 className="font-bold text-[var(--text-primary)] transition-all duration-500">{material.name}</h4>
                                <p className="text-sm text-[var(--text-muted)] transition-all duration-500">{material.description}</p>
                            </div>
                        ))}
                    </div>
                );
            case InfoTab.HowItWorks:
                return (
                    <ol className="space-y-4">
                        {howItWorksSteps.map(step => (
                            <li key={step.title} className="flex items-start">
                                <span className="flex-shrink-0 mr-4 h-8 w-8 bg-[var(--accent-color)] text-[var(--accent-text)] font-bold rounded-full flex items-center justify-center transition-all duration-500">{step.title.charAt(0)}</span>
                                <div>
                                    <h4 className="font-bold text-[var(--text-primary)] transition-all duration-500">{step.title}</h4>
                                    <p className="text-[var(--text-muted)] transition-all duration-500">{step.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                );
            case InfoTab.Physics:
                return (
                     <ol className="space-y-4">
                        {physicsPrinciples.map(step => (
                            <li key={step.title} className="flex items-start">
                                <span className="flex-shrink-0 mr-4 h-8 w-8 bg-[var(--accent-color)] text-[var(--accent-text)] font-bold rounded-full flex items-center justify-center transition-all duration-500">{step.title.charAt(0)}</span>
                                <div>
                                    <h4 className="font-bold text-[var(--text-primary)] transition-all duration-500">{step.title}</h4>
                                    <p className="text-[var(--text-muted)] transition-all duration-500">{step.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                );
            case InfoTab.Circuit:
                return (
                    <div>
                        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 transition-all duration-500">System Schematic</h3>
                        <p className="text-[var(--text-muted)] mb-6 transition-all duration-500">
                            This diagram illustrates the electronic connections for the Safe-Landing system. It shows how the fall detection sensor (e.g., an accelerometer) communicates with the Arduino microcontroller. The Arduino then triggers a relay module, which switches the high-power circuit for the solenoid valve and air pump to rapidly inflate the air cushion.
                        </p>
                        <div className="bg-[var(--card-bg)] p-4 rounded-lg shadow-md mb-8 transition-all duration-500">
                            <img 
                                src="https://storage.googleapis.com/aai-web-samples/apps/preview/2b960c1d-6161-4176-8f24-817865230910/circuit-diagram.png"
                                alt="Circuit diagram for the Safe-Landing system, showing the connections between the Ultrasonic Sensor, Arduino Uno, Relay Module, 12V Air Pump, and the Smart Air Safety Cushion System power source."
                                className="w-full h-auto object-contain rounded-md"
                            />
                        </div>
                        
                        <h4 className="text-lg font-bold text-[var(--text-primary)] mb-4 transition-all duration-500">Key Components in Circuit</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                             {circuitComponents.map(material => (
                                <div key={material.name} className="bg-[var(--card-bg)] rounded-lg p-4 shadow-md text-center transition-all duration-500">
                                    <img src={`https://picsum.photos/seed/${material.imgId}/200/150`} alt={material.name} className="w-full h-24 object-cover rounded-md mb-3" />
                                    <h5 className="font-bold text-[var(--text-primary)] transition-all duration-500">{material.name}</h5>
                                    <p className="text-xs text-[var(--text-muted)] transition-all duration-500">{material.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                );
        }
    }

    return (
        <div className="w-full mt-8">
            <div className="border-b border-[var(--border-color)] transition-all duration-500">
                <nav className="-mb-px flex space-x-2" aria-label="Tabs">
                    <TabButton active={activeTab === InfoTab.About} onClick={() => setActiveTab(InfoTab.About)}>About the Device</TabButton>
                    <TabButton active={activeTab === InfoTab.Materials} onClick={() => setActiveTab(InfoTab.Materials)}>Materials Used</TabButton>
                    <TabButton active={activeTab === InfoTab.HowItWorks} onClick={() => setActiveTab(InfoTab.HowItWorks)}>How It Works</TabButton>
                    <TabButton active={activeTab === InfoTab.Physics} onClick={() => setActiveTab(InfoTab.Physics)}>Physics Principles</TabButton>
                    <TabButton active={activeTab === InfoTab.Circuit} onClick={() => setActiveTab(InfoTab.Circuit)}>Circuit Diagram</TabButton>
                </nav>
            </div>
            <div className="bg-[var(--tab-content-bg)] p-6 rounded-b-lg rounded-r-lg shadow-lg transition-all duration-500">
                {renderContent()}
            </div>
        </div>
    );
};

export default InfoTabs;
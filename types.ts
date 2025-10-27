
export enum SimulationState {
  Idle = 'idle',
  Falling = 'falling',
  Safe = 'safe',
  Unsafe = 'unsafe',
}

export enum InfoTab {
  About = 'about',
  Materials = 'materials',
  HowItWorks = 'how-it-works',
  Physics = 'physics',
  Circuit = 'circuit',
}

export type Theme = 'day' | 'night' | 'dusk' | 'synthwave';
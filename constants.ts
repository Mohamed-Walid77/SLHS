
export const GRAVITY = 9.81; // m/s^2
export const FLOOR_HEIGHT_METERS = 3.5; // meters per floor, more realistic
export const INFLATION_DURATION_SECONDS = 1.0; // seconds, increased for challenge
export const DETECTION_LAG_SECONDS = 0.25; // seconds, slightly increased lag
export const TOTAL_SYSTEM_RESPONSE_TIME = INFLATION_DURATION_SECONDS + DETECTION_LAG_SECONDS;
export const MAX_FLOORS = 5;
export const AIRBAG_STOPPING_DISTANCE_METERS = 1.2; // Assumed compression distance of a fully inflated airbag
export const MAX_SURVIVABLE_G_FORCE = 50; // Approximate G-force limit for human survival in vertical deceleration
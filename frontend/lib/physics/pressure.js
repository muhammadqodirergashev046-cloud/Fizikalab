export const LIQUIDS_PRESSURE = {
  water: { name: 'Suv', density: 1000, color: '#0ea5e9' },
  oil: { name: 'Moy', density: 800, color: '#eab308' },
  mercury: { name: 'Simob', density: 13600, color: '#94a3b8' },
};

export const P_ATM = 101325; // Pa

/**
 * Pure SI-unit physics calculation for solid & hydrostatic pressure.
 */
export function computePressure({ force = 200, area = 0.05, density = 1000, depth = 2, g = 9.8 }) {
  const solidPressure = area > 0 ? force / area : 0;
  const hydrostaticPressure = density * g * depth;
  const totalPressure = P_ATM + hydrostaticPressure;

  return {
    solidPressure,
    hydrostaticPressure,
    totalPressure,
  };
}

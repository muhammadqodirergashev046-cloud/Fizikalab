export const SURFACES = {
  ice: { name: 'Muz', mu: 0.05, color: '#bae6fd' },
  wood: { name: "Yog'och", mu: 0.3, color: '#d97706' },
  asphalt: { name: 'Quruq asfalt', mu: 0.7, color: '#475569' },
  sand: { name: 'Qum', mu: 0.55, color: '#eab308' },
};

/**
 * Pure SI-unit physics calculation for inclined plane / horizontal friction.
 */
export function computeFriction({ mass = 5, mu = 0.3, angleDeg = 0, appliedForce = 0, g = 9.8 }) {
  const rad = (angleDeg * Math.PI) / 180;
  const weight = mass * g;
  const normal = weight * Math.cos(rad);
  const parallelGravity = weight * Math.sin(rad);
  const maxFriction = mu * normal;

  const drivingForce = appliedForce + parallelGravity;
  let frictionForce = 0;
  let netForce = 0;
  let isMoving = false;

  if (Math.abs(drivingForce) <= maxFriction) {
    frictionForce = -drivingForce;
    netForce = 0;
    isMoving = false;
  } else {
    const dir = drivingForce > 0 ? 1 : -1;
    frictionForce = -dir * maxFriction;
    netForce = drivingForce + frictionForce;
    isMoving = true;
  }

  const acceleration = netForce / mass;

  return {
    weight,
    normal,
    parallelGravity,
    maxFriction,
    frictionForce: Math.abs(frictionForce),
    netForce,
    acceleration,
    isMoving,
  };
}

export function consumeFuel (fuel, elapsedMilliseconds, unitsPerSecond) {
  return Math.max(0, fuel - ((elapsedMilliseconds / 1000) * unitsPerSecond))
}

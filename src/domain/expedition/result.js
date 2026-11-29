export function createExpeditionResult ({
  startedAt,
  endedAt,
  startingY,
  lowestY,
  coinsCollected,
  terminationReason
}) {
  return {
    durationMs: Math.max(0, endedAt - startedAt),
    maxAscent: Math.max(0, Math.round(startingY - lowestY)),
    coinsCollected: Math.max(0, Math.floor(coinsCollected)),
    terminationReason
  }
}

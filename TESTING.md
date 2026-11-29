# Testing Strategy

## Current status

The repository has no external test dependency. `package.json` provides `npm test` through Node's built-in test runner, plus Vite `dev` and `build` scripts and a lint script scoped to `src/`. These checks do not establish that all gameplay behavior is correct.

The current game uses Phaser Matter physics and scene events, so a successful build alone cannot verify flight behavior, collisions, lifecycle cleanup, or device input.

## Phase 1 verification record

On 2026-11-27, `npm test` passed all three tests, `npm run lint` passed, and `npm run build -- --outDir /tmp/rocket-phase1-dist` passed. The built-in tests cover collision pair order, multi-pair processing, duplicate collection protection, listener cleanup, and equivalent fuel consumption over equal elapsed time at 30 and 120 updates per second. A headless Chrome smoke check at 720×1280 entered the flight scene through touch input, displayed the rocket, fuel HUD, and spawned coins, and showed no runtime exceptions or console warnings after the Matter body registration correction. A later live flight showed the fuel-exhaustion panel and a nonzero coin counter, exercising natural collection. This was a local browser smoke check, not verification on a physical mobile device or comprehensive keyboard/frame-rate gameplay testing.

## Phase 2 verification record

On 2026-11-27, all five tests, lint, and the production build passed. Full headless Chrome flights at 720×1280 reached fuel exhaustion and displayed the result panel with duration, maximum ascent, collected coins, and termination reason. After moving a collected coin before removing its Matter body and changing end-of-flight cleanup to avoid re-destroying removed bodies, another full flight showed no runtime exceptions and no leftover coins over the panel. The result count matched the HUD. This does not verify physical mobile devices or desktop keyboard input.

## Testing principles

- Test deterministic domain rules independently of Phaser scenes and game objects.
- Keep scene integration checks focused on wiring: input to flight, collisions to outcomes, and outcomes to UI/state transitions.
- Test persistence separately from domain calculations, including save version handling.
- Use manual target-device checks for behavior that depends on browser, packaging, screen, touch, audio, or platform lifecycle.
- Verify the accepted design rules. Tests must not silently turn proposals in `GAME_DESIGN.md` into finalized mechanics.
- Report which checks were run and which were not. Do not claim cross-platform readiness based only on a desktop browser run.

## Proposed test layers

### Domain unit tests

When a test runner is approved and configured, cover pure functions for:

- Resource balances, earning, spending, and insufficient-balance behavior.
- Upgrade and repair eligibility, effects, and costs after those rules are approved.
- Production over elapsed time, storage caps, offline limits, and boundary cases.
- Progression unlock conditions.
- Expedition reward and result calculations.
- Save serialization, validation, and version migration.

Use explicit inputs and expected outputs. These tests should not need to create a Phaser game instance.

### Phaser integration checks

Verify that:

- Boot loads the assets used by active scenes and transitions to the menu.
- Menu starts one flight flow and flight termination leads to one result flow.
- Keyboard and touch input produce the intended flight actions.
- Matter collision pairs identify the correct game objects and resolve each collection once.
- Scene shutdown removes listeners and owned resources; restarting does not duplicate events or scenes.
- HUD values reflect the appropriate flight or player state without becoming the source of truth.

### Manual platform checks

For each approved target, check:

- Portrait layout, aspect ratios, safe areas, scaling, and readable HUD placement.
- Touch, keyboard, and any approved controller input.
- Pause, focus loss, background/resume, and returning to the game.
- Audio and vibration behavior where supported and permitted.
- Save and restore behavior, including offline elapsed time if that feature is approved.
- Performance and memory behavior over repeated flights and scene transitions.

## Baseline verification checklist

Before a release candidate, confirm:

- The app builds using the documented environment and existing project scripts.
- There are no unexpected console errors or debug overlays.
- Flight duration and spawning do not vary with frame rate where they represent elapsed time.
- Collection, rewards, spending, and persistence cannot be applied twice by one interaction.
- Scene restarts do not accumulate event handlers, tweens, physics bodies, or duplicate scene instances.
- All claims are verified on the actual intended platforms, not inferred from the shared codebase alone.

The flight-end rule, resource economy, upgrade effects, and offline-production policy remain open design decisions. Tests for those systems should be added only after the owner approves their behavior.

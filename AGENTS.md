# Development Guide for Coding Agents

## Project direction

- This is an existing Phaser game prototype. Preserve its working behavior, recognizable visual identity, and existing art assets where possible.
- Continue with Phaser and the current JavaScript codebase. Do not migrate to TypeScript or upgrade Phaser unless the project owner explicitly approves that change.
- Keep changes incremental and focused. Do not implement multiple roadmap phases in one change.
- Phaser is the presentation and real-time gameplay layer. Rules that can be expressed without a scene or game object belong in plain JavaScript domain modules.
- Keep domain logic independent of Phaser scenes and game objects so it can be tested without starting the game.
- Share game logic across platforms. Use small platform-specific adapters only for capabilities that genuinely differ, such as input, persistence, vibration, or packaging.

## Before changing code

1. Read the relevant project documentation, especially `PRODUCT.md`, `GAME_DESIGN.md`, `ARCHITECTURE.md`, `ROADMAP.md`, and `TESTING.md`.
2. Inspect the existing implementation before assuming a feature exists. Label observations as current behavior, confirmed direction, or proposal.
3. Preserve the distinction between approved decisions and open design questions. Do not choose resource types, prices, upgrade effects, flight-end rules, offline-production policy, or progression gates without approval.
4. Prefer the smallest change that advances the current roadmap phase. Explain significant tradeoffs and request approval for decisions that materially affect the player experience.
5. Keep the project runnable and avoid unrelated cleanup.

## Code and lifecycle conventions

- Use the existing JavaScript ES module style and repository conventions.
- Keep Phaser-specific rendering, input polling, animation, and physics integration in Phaser-facing code.
- Keep economy, production, upgrades, repairs, progression, and expedition calculations in plain JavaScript modules with explicit inputs and outputs.
- Make state ownership clear. Distinguish temporary flight state from persistent player state.
- Unregister event listeners and clean up timers, tweens, and other scene-owned resources when their owners shut down.
- Avoid frame-rate-dependent rules. Use elapsed time for mechanics that represent time.
- Do not add broad frameworks, generic service layers, or abstractions without a concrete requirement.
- Keep existing visual assets and visual identity. New art or replacement assets require a clear design reason.

## Verification

- Use the project's existing scripts when verification is requested. Do not add dependencies or test tooling without approval.
- Describe what was and was not verified. A successful build does not by itself verify gameplay, browser behavior, or device packaging.
- Add automated tests for pure domain rules when test tooling is approved and available; keep scene and device behavior checks separate.

## Current repository notes

- The project currently uses Phaser 3.80.1 as locked in `package-lock.json`, Vite 8.4.0, and JavaScript. These versions are to remain unchanged unless approved.
- `npm test` uses Node's built-in test runner; keep tests dependency-free unless an additional tool is approved.
- Known audit findings are recorded in `ARCHITECTURE.md`; verify the current code before acting on them because this document can become stale.

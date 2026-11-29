# Architecture

## Approved direction

- Continue with Phaser and the current JavaScript codebase. Do not upgrade Phaser or migrate to TypeScript at this stage.
- Phaser is the presentation and real-time gameplay layer: scenes, rendering, input polling, animation, camera, physics, and moment-to-moment feedback.
- The domain layer is independent of Phaser scenes and game objects. It owns rules and calculations for economy, production, upgrades, repairs, progression, and expedition outcomes.
- Use one shared game logic codebase across browser, mobile, and desktop targets. Add platform-specific adapters only for platform-dependent capabilities.
- Preserve the current visual identity and assets where possible. Extend the project incrementally rather than rewriting it.
- Keep the design practical: add modules when they clarify actual responsibilities, not to create a framework in advance.

## Current technology and entry points

- JavaScript ES modules; no TypeScript configuration.
- Phaser declared as `^3.55.2`, locked at 3.80.1.
- Vite declared as `^8.4.0`, locked at 8.4.0.
- `src/game.js` creates the Phaser game and registers the Boot and menu scenes.
- `src/util/config.js` configures a 720×1280 portrait game, FIT scaling, Matter physics, and horizontal world bounds. Physics debug rendering is disabled in the normal game configuration.
- `index.html` is the Vite entry page. `public/index.html` is a second, legacy-looking page with a `js/game.js` script reference and should be reviewed before relying on it as a deployment entry point.
- `package.json` provides `dev`, `build`, `lint` (scoped to `src/`), and `test` (Node's built-in test runner) scripts.

## Current code organization

| Location | Current responsibility |
| --- | --- |
| `src/scenes/` | Boot/loading, menu, flight, and score/HUD scenes |
| `src/obj/` | Rocket, coin, controls, HUD indicator, button, camera, and end panel objects |
| `src/groups/` | Coin group and coin creation |
| `src/helpers/` | Animation definitions and collision listener setup |
| `src/util/` | Game config, logical-screen coordinate helpers, and vibration utility |
| `src/maps/` | Tilemap helper, currently not used by the active scene flow |
| `public/assets/` | Sprite, map, JSON shape, and audio assets |

## Phase 1 stabilization status

The following corrections were made during Phase 1 stabilization on 2026-11-27. Recheck source before relying on this record because implementation can change.

### Flight and physics

- `src/obj/rocket.js`: powered flight now sets upward Matter velocity while fuel remains. Fuel drains at 60 units per second, preserving the prior 1000-update burn duration at 60 updates per second. Steering angle changes use elapsed time. The existing fuel-exhaustion end panel remains in place; no new end condition was added.
- `src/obj/camera.js` and `src/scenes/mainScene.js`: camera follow is no longer clamped to the initial screen-height world bounds, allowing upward flight to scroll. Camera offset easing and coin spawn timing use elapsed time. Coin timing preserves the previous approximate 41-update interval at 60 updates per second and avoids catch-up spawn bursts.
- `src/util/config.js`: Matter debug rendering is disabled in the normal configuration; horizontal Matter world bounds remain.
- `src/obj/rocket.js`: the tail-fire sprite now references the existing compound-body part without trying to add that part to the Matter world a second time.
- Debug `console.log` calls were removed from the flight update and coin group.

### Collision and content

- The installed Phaser 3.80.1 API does provide `(event, bodyA, bodyB)` for Matter `collisionstart`; the earlier audit's concern about that callback signature was incorrect.
- `src/helpers/collisions.js`: collision handling now checks each pair in `event.pairs`, accepts either body order, and guards against collecting the same coin more than once. It removes its world listener on scene shutdown.
- Only rocket/coin behavior is handled. There is no active obstacle behavior; that remains outside this maintenance phase.
- `src/maps/map1.js`: a tilemap helper exists but is not used by active scenes; the tilemap is not loaded in `src/scenes/boot.js`.
- Several assets, including background, UFO, clouds, and audio, are not used by the active scene flow. Preserve them unless a deliberate asset cleanup is approved.

### State, events, and lifecycle

- `src/scenes/scoreScene.js`: coin count is stored in scene-local data and reset to zero on scene creation; it is not persistent player state.
- `src/game.js`: gameplay scenes are registered once in the game configuration. `src/scenes/menuScene.js` now starts the registered scenes without dynamically adding duplicate scene keys.
- `src/scenes/scoreScene.js` and `src/obj/fuelindicator.js`: registry event listeners are removed when their scene shuts down.
- `src/scenes/boot.js`: the loading completion callback is one-shot and removes its progress listener.
- Some game state and UI still communicate through Phaser events. Expedition results now have a small Phaser-independent domain calculation; player economy and save/load layers do not exist yet.

## Phase 2 expedition results

- `src/scenes/mainScene.js` owns temporary state for the current flight: start time and position, highest ascent, collected coin count, and the final result.
- `src/domain/expedition/result.js` converts explicit measurements into a plain result object without importing Phaser.
- Coin collection is counted on collision, before its HUD animation completes, so the expedition result and in-flight counter use the same count.
- At fuel exhaustion, the scene captures a `fuel_depleted` result, pauses the Matter world, removes remaining coin bodies/tweens from play without re-destroying sprites whose bodies were already removed, and presents the result on the existing final-panel artwork.
- The result is session-only. It is not saved or converted into a player balance.

### Remaining known issues

- Flight still ends by exhausting the existing fuel supply. There is no replay/menu return flow.
- No obstacle spawning or obstacle collision behavior is implemented, and the existing tilemap helper is not connected.
- The result and coin count remain session-only; persistence, economy, upgrades, repairs, and progression are not implemented.
- Input is still the existing keyboard/pointer implementation. Controller support, safe-area layout, and broader device/resolution verification remain future platform work.
- HUD layout uses fixed logical coordinates. The production build reports an unresolved CSS URL and a large main bundle; these did not prevent the observed local browser session but remain build cleanup opportunities.
- Automated tests cover the pure fuel/result calculations and collision handler with mocks. They do not cover all Matter behavior in a real scene, keyboard steering, frame-rate comparisons, or target-device behavior.

### Platform and layout

- `src/util/util.js`: vibration uses browser globals directly and assumes `window` and `navigator` exist.
- `src/obj/controls.js`: input handling is tied to Phaser keyboard and pointer APIs; there is no controller or platform input adapter.
- `src/util/gamescreen.js`, `src/scenes/scoreScene.js`, and `src/obj/fuelindicator.js`: positions and touch-half calculations use fixed logical dimensions or fixed pixel values. They need responsive/safe-area review for different screens.
- There is no persistence, mobile/desktop packaging, or platform-specific adapter structure.

## Target structure (incremental proposal)

Do not move every current file at once. Introduce clearer boundaries as a feature needs them:

```text
src/
  app/             # Game bootstrap and Phaser configuration
  scenes/          # Menu, base, flight, results
  flight/          # Phaser-facing rocket, input, obstacle and collision integration
  domain/
    economy/       # Resource balances, costs, and transactions
    rocket/        # Component definitions, upgrades, and repairs
    base/          # Facility and placement rules
    production/    # Production and elapsed-time calculations
    progression/   # Unlock rules
    expedition/    # Flight results and rewards
  persistence/     # Save schema, versioning, and storage interface
  ui/              # HUD and reusable presentation components
  platform/        # Browser/mobile/desktop capability adapters
```

Start with plain functions and data structures for domain rules. For example, production calculation should accept facility state, stored resources, and elapsed time, then return a result without importing Phaser. Add separate modules only when responsibilities warrant them.

## State and event flow

- A Phaser scene gathers input and updates or queries a domain operation.
- Domain operations receive explicit data and return state changes/results; they do not read the Phaser registry or scene objects.
- Scene-owned objects present domain state and translate domain outcomes into animations, sounds, and HUD updates.
- Keep expedition state temporary until the result is resolved. Persist player state through a persistence adapter after agreed reward/transaction rules are applied.
- Use events for communication where they reduce coupling, and keep event ownership and cleanup explicit. Do not use a global event registry as the default database for game state.

## Persistence and platform adapters

Begin with a small, versioned local save behind a storage adapter. The selected web storage mechanism and future migration policy remain implementation decisions. Domain logic should receive data and timestamps rather than calling browser APIs. Add adapters for storage, input, vibration, and packaging only as targets require them. Cloud saves and online services are not currently in scope.

## Cross-platform approach

Build and validate the shared browser game first. Keep domain rules and game content shared; isolate differences in input, storage, lifecycle, screen/safe-area behavior, and packaging. Add Android/iOS and desktop wrappers after the web loop is stable, and verify them on actual target devices. Do not fork gameplay logic by platform.

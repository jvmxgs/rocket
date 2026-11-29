# Development Roadmap

This roadmap is incremental. Each phase should be reviewed before starting the next. Acceptance criteria describe a reviewable outcome; design-dependent details remain proposals until approved in `GAME_DESIGN.md`.

## Phase 1 — Stabilize the flight prototype

**Status (2026-11-27):** Phase 1 corrections and acceptance checks are complete for the existing desktop-browser prototype. Three built-in tests pass, lint and production build pass, and a headless Chrome portrait smoke check exercised launch, ascent, fuel exhaustion, and natural coin collection. Physical-device testing and broad frame-rate comparison remain platform-hardening work; see `TESTING.md`.

**Goal:** make the existing flight coherent and predictable while preserving its identity, assets, and JavaScript/Phaser stack.

**Work:** agree the powered flight and flight-end rules; correct thrust, fuel timing, collision event handling, scene flow, lifecycle cleanup, and debug settings; remove or gate debug logging; clarify the active asset and map path.

**Acceptance criteria:**

- Rocket behavior is consistent across different frame rates.
- Fuel drains according to elapsed time and powered flight behaves as approved.
- Coin collision and collection work reliably; no unhandled obstacle behavior is implied.
- Starting and ending a flight follows one clear scene flow without duplicate scene registration or stale listeners.
- The prototype remains runnable through the existing Vite workflow, and current visual assets remain intact.

**Approval dependencies:** flight controls, fuel behavior, flight-end condition, and whether integrity is part of this phase.

## Phase 2 — Expedition results and temporary flight state

**Status (2026-11-27):** Result data and presentation are implemented and verified in a full portrait browser flight; all five automated tests pass. No persistent player state or replay/menu return flow was added. Temporary state is initialized when the flight scene is created.

**Goal:** make a flight resolve into a clear, reviewable expedition outcome.

**Acceptance criteria:**

- A flight has explicit temporary state for collected items and its termination reason.
- A results view shows the agreed outcome and reward calculation.
- Starting a new expedition resets temporary state without erasing player state.
- Flight and result calculations that do not need Phaser can run independently of a scene.

**Approval dependencies:** expedition metrics, reward set, loss/repair rules, and results presentation.

## Phase 3 — Save and basic economy

**Goal:** retain player progress between sessions and make one earning/spending loop work.

**Acceptance criteria:**

- A versioned player save persists the agreed minimal state and handles missing or older save data safely.
- Expedition rewards update player balances once, and an approved transaction can spend them once.
- Temporary expedition values are not confused with saved balances.
- Economy calculations are isolated from Phaser and have automated coverage once a test runner is approved/configured.

**Approval dependencies:** resource names, storage model, reward values, costs, save policy, and migration requirements.

## Phase 4 — Rocket repair and first upgrade

**Goal:** make player investment visibly and functionally change the rocket.

**Acceptance criteria:**

- The player can perform the agreed repair or upgrade action with clear eligibility and cost feedback.
- The selected upgrade changes an approved flight property and a visible rocket property.
- Upgrade and repair rules are separate from scene presentation and are repeatable without duplicate charges.

**Approval dependencies:** component list, effect, visuals, upgrade limits, repair model, costs, and unlock rules.

## Phase 5 — First base and construction area

**Goal:** introduce a separate base environment with visible development.

**Acceptance criteria:**

- The player can view a defined building area and place the approved initial facility or facilities.
- Placement and construction constraints are clear, and invalid placements are rejected with feedback.
- Facility progress has a visible consequence beyond a changed statistic.
- Base state is saved and restored.

**Approval dependencies:** facility selection, grid/free placement, area limits, construction rules, visuals, and expansion conditions.

## Phase 6 — Production and offline progress

**Goal:** let an approved facility produce resources with clear caps and elapsed-time behavior.

**Acceptance criteria:**

- Production is calculated by a Phaser-independent domain function.
- Active and offline production use the same agreed rate and storage cap rules.
- Returning after elapsed time updates production without exceeding the cap or duplicating output.
- Time changes and edge cases follow an approved policy.

**Approval dependencies:** outputs, rates, storage caps, offline limit, and system-clock manipulation policy.

## Phase 7 — Progression and exploration

**Goal:** expand the loop with new rocket options, facilities, and destinations.

**Acceptance criteria:**

- New content is unlocked by explicit, testable progression rules.
- At least one new exploration milestone unlocks a visible or functional option.
- Added content builds on established systems rather than introducing parallel implementations.

**Approval dependencies:** progression structure, milestones, content scope, and difficulty model.

## Phase 8 — Platform hardening and release preparation

**Goal:** package the shared game for approved browser, mobile, and desktop targets.

**Acceptance criteria:**

- The same gameplay and domain logic are used on all selected platforms.
- Screen layout, input, persistence, lifecycle, audio, and vibration are verified for each target.
- Build and manual verification steps are documented and repeatable.
- Performance and accessibility issues found on target devices are addressed.

**Approval dependencies:** initial release platforms, packaging choices, supported devices, and release requirements.

## Phase 9 — Difficulty tuning

**Goal:** tune difficulty only after a stable flight loop and enough play data exist.

**Acceptance criteria:**

- Difficulty signals, adjustment bounds, and player protections are documented and approved.
- Tuning changes are measurable and do not produce sudden or unexplained difficulty spikes.
- Beginner and experienced play paths are reviewed.

**Approval dependencies:** adaptation signals, bounds, and the definition of fair difficulty.

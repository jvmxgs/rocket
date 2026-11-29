# Game Design

## Decision labels

- **Current prototype:** present in the repository, even if incomplete.
- **Confirmed direction:** explicitly approved project direction.
- **Proposal:** a possible design that still needs owner approval. Proposals must not be treated as final implementation requirements.

## Player experience

**Confirmed direction:** The game identity is **THE CREATOR**. Players should feel ownership of the rocket and space base they build. Arcade flights, upgrades, construction, and exploration should reinforce that feeling. The initial fantasy is escaping the planet and then exploring space.

**Current prototype:** The project has a portrait-oriented rocket-and-coins flight prototype. The implementation does not yet deliver a complete progression loop.

## Current implemented elements

- A Phaser menu scene with a play button.
- A rocket object, keyboard and touch input handling, and a fuel counter.
- A fuel HUD indicator.
- Coin spawning and a coin collection animation path.
- A score scene that counts collected coins for the active session.
- Phaser Matter physics configuration.

These are code-level elements, not confirmation that the flight or progression is complete. Phase 1 stabilization now applies upward movement while fuel remains, drains fuel by elapsed time, and handles coin collision pairs in either body order. The coin count is still session-only and is not saved. See `ARCHITECTURE.md` for the implementation status and remaining limitations.

## Approved Phase 2 expedition result

The result view reports flight duration, maximum ascent, coins collected during that flight, and the reason the flight ended. The current flight ends when fuel is depleted. This phase does not add damage, repair, persistent currency, or new flight-end rules. Results are temporary and use the existing final-panel artwork.

## Intended loop (proposal)

The following loop reflects the project vision but is not yet a finalized specification:

1. Develop the space base and prepare the rocket.
2. Launch an expedition.
3. Control the rocket during an arcade flight, collect resources, and avoid hazards.
4. End the flight when an agreed condition is met.
5. Review expedition results and receive agreed rewards.
6. Repair or upgrade the rocket and develop the base.
7. Launch another expedition.

The exact controls, failure condition, rewards, and costs require approval.

## Rocket design (proposal)

The rocket should have a relatively small number of meaningful upgradeable components, with both functional and visual consequences. Engines, fuel tanks, armor, stabilizers, and resource collectors have been suggested as candidates. Different rocket designs or configurations may be unlocked later.

The component list, upgrade effects, configuration rules, visual tiers, prices, and unlock conditions are all open decisions.

## Base design (proposal)

The base is a separate environment from flight. Facilities occupy physical space on a limited building area, which may expand through progression. Candidate initial facilities include a Power Generator, Workshop, and Storage Facility; refineries and laboratories are possible later additions.

The base should change visually as it develops, rather than expressing progress only through numbers. Facility list, placement rules, construction time, resource inputs and outputs, capacities, and expansion conditions have not been approved.

## Economy and production (proposal)

The prototype coin counter is session-only and is not a player economy. A future economy needs explicit resource definitions, earning and spending rules, storage limits, and persistent player state.

Facilities may produce while the player is active and while the game is closed, subject to storage limits and balancing. Offline production policy, elapsed-time handling, maximum offline duration, resource types, and rates require approval before implementation.

## Flight end and difficulty (open design)

The vision mentions rocket integrity as a possible flight-end condition, while the prototype currently ends powered flight when fuel reaches zero. The final condition is undecided. Integrity, fuel, mission objectives, and combinations of these are options, not approved rules.

Adaptive difficulty is a future goal. Its signals, range, safeguards for beginners, and behavior for skilled players need design work and approval. It should be evaluated only after a stable flight loop exists.

## MVP proposal

The proposed first complete loop is deliberately small:

- A reliable, time-based powered ascent and one agreed flight-end condition.
- A small flight with working collision, one hazard type, and one collectible.
- An expedition result with a persistent reward.
- A basic repair or upgrade transaction.
- A small base area with one or two facilities and visible development.
- One capped production mechanic, including a defined offline calculation.

This is a proposed scope. Exact items, values, art requirements, and acceptance thresholds need approval before the relevant roadmap phases begin.

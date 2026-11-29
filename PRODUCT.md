# Product Vision

## Status of statements

- **Confirmed direction** means the project owner has explicitly approved the product direction.
- **Current prototype** describes behavior observed in the repository; it does not imply that the behavior is complete or that it is a final design decision.
- **Proposal / open question** identifies a direction that needs further design approval.

## Confirmed direction

The core identity of the game is **THE CREATOR**. Players should feel that they are building a rocket and a space base that are personally theirs. Flights, upgrades, and construction should contribute to that creation.

The game is intended to combine arcade flight, incremental progression, construction, and exploration. The initial premise is escaping the planet, followed by continued exploration in space.

The project will continue using Phaser and its existing JavaScript codebase for now. The approved architecture direction keeps Phaser responsible for presentation and real-time gameplay, while domain rules remain independent of Phaser scenes and game objects. The game should share as much logic as possible across web, mobile, and desktop, with platform-specific adapters where needed.

The existing visual identity and assets should be preserved where possible.

## Current prototype

The repository contains a portrait-oriented Phaser prototype with a menu, a rocket scene, a fuel indicator, and collectible coins. A session coin counter is shown during flight. Phase 2 adds a temporary expedition result with flight time, maximum ascent, collected coins, and the existing fuel-exhaustion reason. The current code does not persist collected coins or provide an economy, upgrades, repairs, a base, or player progression.

The current implementation is incomplete in places; consult `ARCHITECTURE.md` for audited technical findings. Prototype behavior should not be mistaken for final game rules.

## Product goals

- Make each expedition contribute to a persistent sense of ownership and creation.
- Connect arcade flight to meaningful development of the rocket and base.
- Let progression have visible as well as functional consequences.
- Keep the implementation maintainable and extend the existing project incrementally.
- Target browsers, Android and iOS, and desktop operating systems through one shared game codebase where practical.

## Not yet decided

The following are proposals or open questions, not approved product specifications:

- The exact set and names of resources, currencies, and collectible items.
- The precise flight-end conditions and whether a flight ends through fuel, integrity, objectives, or a combination.
- The final upgradeable rocket components, their effects, appearance changes, and unlock structure.
- Which facilities are in the first release, how they are placed, and how construction areas expand.
- Production rates, storage capacities, offline-production limits, and clock or save abuse policy.
- Economy values, repair costs, progression gates, and expedition rewards.
- Difficulty adaptation rules and the performance signals they use.
- Monetization, online services, cloud saves, and release scope.

These decisions should be made in `GAME_DESIGN.md` before they are implemented.

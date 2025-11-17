# Maka Platform Overview

## What exists today
- **Platform client (`apps/client`)** – a simple hub with navigation for character selection and game selection. The client currently exposes placeholder character selection and logs when a user chooses a game to launch.
- **Character Editor (`apps/character-editor`)** – a standalone editing experience with tabs for body, outfit, and animation editing, plus a placeholder character list panel.
- **Game prototypes (`apps/games`)** – multiple lightweight game frontends sharing a similar scene-based shell:
  - **Maka House** – a housing prototype with visit and build modes plus an in-world portal showcase.
  - **Maka MOBA** – a multiplayer online battle arena shell with Play/Create/Join Custom scenes.
  - **Maka MMORPG** – an MMO shell with the same Play/Create/Join Custom scene flow.
  - **Maka Combat Platformer** – a stub for a platform-fighting mode (structure mirrors the other games).
  - **Maka Party** – a stub for a party/board-style experience (structure mirrors the other games).

## Game folder structure
Across the game prototypes, folders are organized to keep player-facing scenes, UI wiring, and data-driven content separate:
- **`src/main.js`** – boots the game shell, wires scene buttons, and renders the active scene.
- **`src/scenes/`** – self-contained views such as `Play`, `Create`, `JoinCustom`, or housing-specific scenes like `HouseInterior` and `BuildMode`.
- **`src/ui/`** – shared UI widgets and create/play menu layouts that scenes compose (used in House and MOBA; the Party and Combat Platformer stubs are expected to follow suit).
- **`src/content/` and `src/data/`** – authored content and structured data (abilities, items, maps, housing assets, etc.) that power the scenes.
- **`src/game/`** – gameplay logic layers (housing systems, portal definitions, or controllers/adapters in the MOBA prototype).
- **`src/player-config/`** – player-specific configuration scaffolding.
- **`src/saved/`** – seed data and saved presets such as UI layouts, house layouts, furniture sets, and curated gameplay sets.
- **`src/config/`** – environment or game configuration defaults.

## How portals work in Maka House
- Portal definitions live in `src/game/portals/PortalDefinition.js`, where each portal stores an ID, label, target game, variant, URL, and presentation art/frame.
- Demo portal data in `src/game/portals/PortalDemoData.js` lists sample destinations (e.g., MOBA arena, MMORPG dungeon, Party board) that reference other Maka games and embed the URL needed to launch them.
- The House Interior scene (`src/scenes/HouseInterior/index.js`) renders these definitions as clickable portal cards; clicking logs the destination that would be launched, illustrating how the housing space can act as an in-world launcher into other experiences.

## Long-term plan
- **Unified launcher and identity** – the `apps/client` shell and in-world House portals point toward a single entry point where players pick characters and hop into different Maka games without leaving the platform.
- **Shared tooling** – the Character Editor and common game folder conventions enable consistent authoring of characters, UI, scenes, and data across every game prototype.
- **Multi-genre network** – housing, MOBA, MMORPG, party, and combat platformer modes are all scaffolded in parallel, signaling a roadmap to connect multiple genres through shared technology and portal-based travel.

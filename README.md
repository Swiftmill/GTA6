# GTA6 Web Demo

A modular open-world sandbox prototype targeting WebGL2/WebGPU browsers with a shared authoritative multiplayer server.

## Quick start

```bash
npm install
npm run dev
```

This will start both the Vite-powered client (http://localhost:5173) and the authoritative WebSocket server (ws://localhost:8080).

### Additional scripts

- `npm run build` – Generates a production build for the client and compiles the Node.js server to `server/dist`.
- `npm run preview` – Serves the built client locally for smoke testing.
- `npm test` – Executes unit tests powered by Vitest.
- `npm run lint` – Runs ESLint against both client and server TypeScript sources.

## Project structure

```
├── client               # Vite + TypeScript client
│   ├── index.html
│   ├── public/data      # JSON definitions (world, missions, vehicles...)
│   └── src
│       ├── core         # Engine, ECS, rendering, physics, audio, networking
│       └── ui           # HUD and UI controls
├── server               # Node.js authoritative simulation
│   └── src
├── data                 # Authoritative JSON data (also mirrored to client/public)
├── tests                # Vitest smoke/unit tests
└── README.md
```

## Assets & licensing

All bundled data files are handcrafted placeholders and royalty-free. No binary assets are included in this prototype. When adding future art/audio, ensure the licenses permit redistribution.

## Roadmap (MVP steps)

1. Character movement, TPS camera, block-out city (implemented scaffolding).
2. Vehicle handling, collisions, mini-map.
3. Traffic & pedestrian AI with police notoriety escalation.
4. Combat mechanics, ragdoll, damage.
5. Delivery-style missions with checkpoints and persistence.
6. Multiplayer synchronisation for players & vehicles.
7. Asset streaming, dynamic weather, and radio system.

## Data-driven systems

- `data/world.json` – World metadata, districts, and day/night timings.
- `data/traffic.json` – Traffic spline definitions and densities.
- `data/vehicles.json` – Vehicle handling presets.
- `data/weapons.json` – Weapon balance sheet.
- `data/missions/*.json` – Mission steps and objectives.
- `data/police.json` – Notoriety escalation rules.

## Testing philosophy

Focus on deterministic gameplay-critical systems (physics shims, ECS, mission flow, replication). The included Vitest suite demonstrates how to cover ECS behaviours.

## Contributing

1. Fork & branch.
2. Run lint/tests before pushing.
3. Keep modules small, documented, and favour composition via ECS components.

# 3D Cake Customizer update

The Custom Cake Builder now uses Three.js for a WebGL-based 3D cake preview.

## Install and run

From the `cake-shop` folder, run:

```bash
npm install
npm run dev -- --port 5203
```

`npm install` is important because Three.js was added as a dependency. Use `npm install` (not `npm ci`) so npm can update the existing lockfile for the new dependency.

## Current 3D interactions

- Round, square, rectangle and heart cake geometry.
- Single, double and triple tiers.
- Small, medium and large cake dimensions.
- Frosting colour and flavour-dependent sponge colour.
- Individual 3D decoration meshes for berries, chocolate pieces, flowers, candles, sprinkles and toppers.
- OrbitControls for rotation and zoom.
- Drag decorations onto the cake surface; select a decoration to rotate, resize or remove it.
- Existing customization pricing and cart flow are retained.

The current project is a frontend application. Its existing admin customization data is browser/localStorage-based; a production multi-user admin CMS and server-side order persistence still require a backend/API and database integration.

# Venturo

Collection 01, AERO 武士: a fashion site where you dress a 3D model piece by piece, rendered live with React Three Fiber.

Live: https://venturo.vercel.app

## Run it

```bash
npm install
npm run dev
```

## How it's organised

```
src/
  app/        App shell and the list of sections
  scene/      Everything 3D: Stage (canvas), Lighting, CameraRig, Avatar, material finishes
  ui/         Loader, Nav, Landing, Atelier (configurator), Collection, About, each with its own CSS
  data/       wardrobe.js: every garment, its mesh names, swatch and compatibility rules
  state/      LookContext: the selected line, outfit, camera focus and angle
  hooks/      Section navigation (wheel, keys, swipe) and the mobile breakpoint
  styles/     Design tokens and base styles
public/
  models/venturo.glb   The model (Draco geometry, WebP textures capped at 1024 px)
  fonts/               Anurati
```

## Adding a garment

1. Add the mesh to the model in Blender and export `public/models/venturo.glb`.
2. Add one entry to the right slot in `src/data/wardrobe.js` with the mesh name(s), a display name, material and swatch colour.

The configurator, the 3D visibility and the "Save look" caption all read from that file.

## Look and feel

- **Lighting** (`scene/Lighting.jsx`): a studio environment built from light panels in the scene, plus key, pink rim and warm rim lights.
- **Fabric** (`scene/materials.js`): per-material roughness and sheen, since several exported fabrics had roughness 0 and looked like plastic.
- **Camera** (`scene/CameraRig.jsx`): the model stays still and the camera frames the whole look or one body area, and keeps the model clear of the panel on desktop and the sheet on mobile.

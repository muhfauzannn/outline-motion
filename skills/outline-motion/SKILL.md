---
name: outline-motion
description: Generate animated SVG icons in outline and filled styles, separately or as a matched pair. Supports autoplay loops and motion triggered by hover, keyboard focus, click, or tap, with reduced-motion support.
---

# Outline Motion

Produce reusable 24 × 24 SVGs with embedded CSS animation. Outlines use round caps and joins and a default 2-unit stroke. Filled icons use solid silhouettes with transparent cutouts. Resolve `scripts/generate.cjs` relative to this skill folder. It runs with Node.js 20+ and uses the same renderer as the browser studio.

Always deliver the icon as an actual `.svg` file. A static request uses `--motion static`. An infinite animation uses a motion preset with `--trigger loop`. Both deliver vector SVG. Link to every saved SVG in the response. Generate a separate raster or video preview only when explicitly requested, and keep the SVG file links in the response.

1. Run `node scripts/generate.cjs --list` to see the built-in shapes and presets. Use the matching built-in shape when available. Preserve the user's requested stroke, color, and preset. Use `--color currentColor` for icons meant to inherit color when inlined. Give standalone image assets a concrete color.
2. Pick motion from the verb or function. Use `ring` for bells, `hop` for badges and favorites, `clasp` for hinges, `drift` for floating objects, `sparkle` for highlights, `bounce` for tokens, `draw` for line reveal, or `static` for a still SVG. The renderer holds a legible rest pose and respects reduced-motion preferences.
3. Match the requested trigger. `--trigger loop` plays automatically and is the default. `--trigger hover` plays once when the pointer enters or keyboard focus becomes visible. `--trigger click` plays once on each click, tap, Enter, or Space. For interactive assets, use inline SVG markup or embed the file with `<object type="image/svg+xml">`. Click uses a small embedded script that needs script execution. `<img>` supports autoplay but can't forward pointer or keyboard input to the SVG.
4. Use `--variant outline` (the default) or `--variant filled` with `--out <file.svg>` for one file. When asked for both, generate the pair in one call and link both files. For example, `node scripts/generate.cjs bell --motion ring --variant both --trigger hover --out-dir .` produces `bell-ring-outline-hover.svg` and `bell-ring-filled-hover.svg`.
5. For new subjects, author the geometry on the 24-unit grid with about one unit of visible padding in motion. Use a temporary JSON spec with a `name`, optional default `motion`, optional `pivot` of `[x, y]`, `parts` for outline paths, and `filledParts` for filled paths. Supply the arrays for whichever variants are requested. Draw filled parts as closed silhouettes and put each cutout in a subpath of its surrounding shape. Each part has a path `d`, an optional hinge `pivot`, and optional `follows: true` for the preset's secondary motion. For example:

   ```json
   {
     "name": "Chevron",
     "motion": "draw",
     "parts": [{ "d": "M5 9l7 7 7-7" }],
     "filledParts": [{ "d": "M4 9l2-2 6 6 6-6 2 2-8 8z" }]
   }
   ```

   Run `node scripts/generate.cjs --spec custom.json --variant both --out-dir .`. Keep details on their own path when they need separate timing. For a hinged part, place its pivot at the attachment point.
6. Open the result in a browser if available. Check that each variant reads at 24 px, has room for its largest pose, responds to its trigger, and settles without a visible jump. When the user asks to see it, link directly to the browser-viewable SVG.

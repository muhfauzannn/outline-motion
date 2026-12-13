---
name: outline-motion
description: Generate outline and filled SVG icons with motion authored for each subject. Morph and redraw path geometry, animate individual parts, and export as autoplay, hover, focus, or click SVGs with reduced-motion support.
---

# Outline Motion

Produce reusable 24 × 24 SVGs with native path animation. Outlines use round caps and joins and a default 2-unit stroke. Filled icons use silhouettes with transparent cutouts. Resolve `scripts/generate.cjs` relative to this skill folder. It runs with Node.js 20+ and uses the same renderer as the browser studio.

Always deliver the icon as an actual `.svg` file. A static request uses `--motion static`. An infinite animation uses a motion preset with `--trigger loop`. Both deliver vector SVG. Link to every saved SVG in the response. Generate a separate raster or video preview only when explicitly requested, and keep the SVG file links in the response.

1. Run `node scripts/generate.cjs --list` to see the built-in shapes and presets. Use the matching built-in shape when available. Preserve the user's requested stroke, color, and preset. Use `--color currentColor` for icons meant to inherit color when inlined. Give standalone image assets a concrete color.
2. Start from an action specific to the subject. A lock lifts its shackle out of the body, a cloud releases staggered raindrops, and a pencil tip leads a growing ink stroke. Choose which contours change, which part stays anchored, and when a secondary detail appears. Use the built-in `icon` motion by default. Use a shared preset such as `ring`, `drift`, or `draw` when the user requests one. For a new animated subject, author its own path poses so that the action visibly changes the drawing.
3. Match the requested trigger. `--trigger loop` plays automatically and is the default. `--trigger hover` plays once when the pointer enters or keyboard focus becomes visible. `--trigger click` plays once on each click, tap, Enter, or Space. Open interactive assets directly in a browser, use inline SVG markup, or embed the file with `<object type="image/svg+xml">`. The interactive path animation uses a small embedded script. `<img>` supports autoplay.
4. Use `--variant outline` (the default) or `--variant filled` with `--out <file.svg>` for one file. When asked for both, generate the pair in one call and link both files. For example, `node scripts/generate.cjs lock --variant both --trigger hover --out-dir .` produces `lock-icon-outline-hover.svg` and `lock-icon-filled-hover.svg`.
5. For new subjects, author the geometry on the 24-unit grid with about one unit of visible padding in motion. Use a temporary JSON spec with a `name`, `parts` for outline paths, and `filledParts` for filled paths. Supply the arrays for whichever variants are requested, with an animated path in each requested variant. Each part has a rest path `d` and optional `poses` as `[percent, path]` pairs. Use increasing whole percentages from 1 to 99 and preserve the same path commands and coordinate counts across poses. A path returns to its rest shape at the end of the cycle. Keep a rest hold by adding a rest pose before the end. Draw filled parts as closed silhouettes and put each cutout in a subpath of its surrounding shape. Use optional `opacity` keys for details that appear on a beat and `stroke` to draw a small line accent in a filled icon. A `stroke` of `0` fills a part in an outline icon. For example:

   ```json
   {
     "name": "Chevron",
     "parts": [{ "d": "M5 9L12 16L19 9", "poses": [[24, "M5 9L12 13L19 9"], [45, "M5 9L12 17L19 9"], [65, "M5 9L12 16L19 9"]] }],
     "filledParts": [{ "d": "M4 9L6 7L12 13L18 7L20 9L12 17Z", "poses": [[24, "M4 9L6 7L12 10L18 7L20 9L12 14Z"], [45, "M4 9L6 7L12 14L18 7L20 9L12 18Z"], [65, "M4 9L6 7L12 13L18 7L20 9L12 17Z"]] }]
   }
   ```

   Run `node scripts/generate.cjs --spec custom.json --variant both --out-dir .`. Keep details on their own path when they need separate timing. When the user selects a shared preset, optional `pivot` and `follows` fields identify hinge points and secondary parts.
6. Open the result in a browser if available. Check that each variant reads at 24 px, has room for its largest pose, responds to its trigger, and settles without a visible jump. When the user asks to see it, link directly to the browser-viewable SVG.

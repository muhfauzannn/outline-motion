---
name: outline-motion
description: Generate animated Lucide-style outline SVG icons from a subject, a built-in icon, or a simple SVG drawing. Use for animated line icons, ringing notification bells, icon motion presets, and standalone SVG loops with reduced-motion support.
---

# Outline Motion

Produce a reusable 24 × 24 SVG with round caps and joins, a default 2-unit stroke, and embedded CSS animation. Resolve `scripts/generate.cjs` relative to this skill folder. It runs with Node.js 20+ and uses the same renderer as the browser studio.

1. Run `node scripts/generate.cjs --list` to see the built-in shapes and presets. Use the matching built-in shape when available. Preserve the user's requested stroke, color, and preset. Use `--color currentColor` for icons meant to inherit color when inlined. Give standalone image assets a concrete color.
2. Pick motion from the verb or function. Use `ring` for bells, `hop` for badges and favorites, `clasp` for hinges, `drift` for floating objects, `sparkle` for highlights, `bounce` for tokens, `draw` for line reveal, or `static` for a still SVG. The renderer holds a legible rest pose and respects reduced-motion preferences.
3. Generate an SVG at the requested destination or a descriptive new filename in the working project. For example, `node scripts/generate.cjs bell --motion ring --color '#c94828' --out bell-ring.svg`.
4. For new subjects, author the geometry on the 24-unit grid with about one unit of visible padding in motion. Use a temporary JSON spec with a `name`, optional default `motion`, optional `pivot` of `[x, y]`, and `parts` in draw order. Each part has a path `d`, an optional hinge `pivot`, and optional `follows: true` for the preset's secondary motion. For example:

   ```json
   {
     "name": "Chevron",
     "motion": "draw",
     "parts": [{ "d": "M5 9l7 7 7-7" }]
   }
   ```

   Run `node scripts/generate.cjs --spec custom.json --out chevron.svg`. Keep simple details on their own path when they need separate timing. For a hinged part, place its pivot at the attachment point.
5. Open the result in a browser if available. Check that it reads at 24 px, has room for its largest pose, and settles without a visible jump. Link the generated SVG in the response. If the user asks to see motion in chat, offer a browser-viewable SVG and a looping preview when the environment can render one.

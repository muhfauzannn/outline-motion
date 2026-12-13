# Outline Motion

Outline Motion generates animated 24 × 24 outline and filled SVG icons for Codex and Claude Code. Export either style or a matching pair, with autoplay, hover, or click. Every export shows a still pose under reduced motion.

![A ringing bell in terracotta](bell-ring.gif)

[Download the static bell SVG](bell-static.svg) · [Download the looping outline bell SVG](bell-ring.svg) · [Download the looping filled bell SVG](bell-ring-filled.svg)

## Use the skill

Codex can discover the project-scoped skill when you open this checkout. For a personal installation across projects, run these commands from the repository root and then start a new session. [Codex skill locations](https://developers.openai.com/api/reference/cli) · [Claude Code skill locations](https://code.claude.com/docs/en/skills)

```sh
# Codex
mkdir -p ~/.agents/skills
cp -R skills/outline-motion ~/.agents/skills/

# Claude Code
mkdir -p ~/.claude/skills
cp -R skills/outline-motion ~/.claude/skills/
```

In Codex, try `$outline-motion Make a ringing bell in outline and filled versions`. In Claude Code, try `/outline-motion Make a ringing bell in outline and filled versions`.

The skill can apply a preset to one of 12 built-in icons or draw a new icon from your description. See [SKILL.md](skills/outline-motion/SKILL.md) for the custom geometry format.

## Use the generator

Open [index.html](index.html) in a browser and choose **Both** to compare the two variants. Use **Play on** to select a trigger, then try it in the preview. Each variant can be copied or downloaded as a separate SVG. To compare your own artwork, import an outline SVG with its matching filled SVG. On macOS, run `open index.html` from the repository root. The studio runs locally without a server or build step.

For terminal use, install Node.js 20 or newer. The CLI can create a new SVG on disk or print the markup to stdout. Static and animated modes both export vector SVG. The GIF shown above is a README preview.

```sh
node skills/outline-motion/scripts/generate.cjs --list
node skills/outline-motion/scripts/generate.cjs bell --motion static --out my-still-bell.svg
node skills/outline-motion/scripts/generate.cjs bell --motion ring --out my-bell.svg
node skills/outline-motion/scripts/generate.cjs bell --motion ring --variant both --trigger hover --out-dir .
```

## Embed an SVG

- **Loop** starts automatically and works in `<img>`.
- **Hover or focus** plays once on hover or visible keyboard focus. It resets when the interaction ends.
- **Click or tap** plays once per activation. The icon also responds to Enter and Space.

Open interactive exports directly in a browser, paste them as inline SVG markup, or embed them as documents with `<object type="image/svg+xml">`. The click export includes a script that needs to run. An SVG loaded through `<img>` shows the resting pose for hover and click exports. [SVG image and document behavior](https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/Scripting)

## Credits

Motion keyframes are adapted from [Kelvin Adithya’s fun-isometric](https://github.com/kelvinkn17/skills/tree/main/skills/fun-isometric). The icons follow the [Lucide design conventions](https://lucide.dev/contribute/icons/design-principles). The [third-party license](skills/outline-motion/THIRD-PARTY-LICENSE.txt) covers the adapted motion data.

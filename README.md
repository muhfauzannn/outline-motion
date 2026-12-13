# Outline Motion

Outline Motion generates animated 24 × 24 outline SVG icons for Codex and Claude Code. SVGs carry their own CSS animation, work directly in an `<img>`, and show a still pose under reduced motion.

![A ringing bell in terracotta](bell-ring.gif)

[Download the sample SVG](bell-ring.svg)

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

In Codex, try `$outline-motion Make a terracotta ringing bell`. In Claude Code, try `/outline-motion Make a terracotta ringing bell`.

The skill can apply a preset to one of 12 built-in icons or draw a new icon from your description. See [SKILL.md](skills/outline-motion/SKILL.md) for the custom geometry format.

## Use the generator

Open [index.html](index.html) in a browser to search the library, import a simple 24 × 24 SVG, preview and scrub a preset, and copy or download the result. On macOS, run `open index.html` from the repository root. The studio runs locally without a server or build step.

For terminal use, install Node.js 20 or newer. The CLI can create a new SVG on disk or print the markup to stdout.

```sh
node skills/outline-motion/scripts/generate.cjs --list
node skills/outline-motion/scripts/generate.cjs bell --motion ring --out my-bell.svg
```

## Credits

Motion keyframes are adapted from [Kelvin Adithya’s fun-isometric](https://github.com/kelvinkn17/skills/tree/main/skills/fun-isometric). The icons follow the [Lucide design conventions](https://lucide.dev/contribute/icons/design-principles). The [third-party license](skills/outline-motion/THIRD-PARTY-LICENSE.txt) covers the adapted motion data.

#!/usr/bin/env node
'use strict';

const { createHash } = require('node:crypto');
const { readFileSync, writeFileSync } = require('node:fs');
const { parseArgs } = require('node:util');
const { icons, motions, part, path, exportSvg } = require('./renderer.js');

const usage = `Outline Motion

Usage:
  node generate.cjs --list
  node generate.cjs <icon> [--motion <preset>] [--stroke <width>] [--color <color>] [--out <file.svg>]
  node generate.cjs --spec <icon.json> [--motion <preset>] [--stroke <width>] [--color <color>] [--out <file.svg>]

Options:
  --list     Show the library and available presets
  --spec     Read a custom icon from JSON
  --motion   Override the icon's default motion
  --stroke   Outline width in SVG units (default 2)
  --color    Hex color or currentColor (default #c94828)
  --out      Create a new file (default stdout)`;

function readPivot(value) {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length !== 2 || !value.every(axis => Number.isFinite(axis) && axis >= 0 && axis <= 24)) {
    throw new Error('A pivot must contain two numbers between 0 and 24.');
  }
  return value;
}

function readSpec(file) {
  const source = readFileSync(file, 'utf8');
  const spec = JSON.parse(source);
  if (typeof spec?.name !== 'string' || !spec.name.trim() || spec.name.length > 80 || /[\x00-\x1f]/.test(spec.name)) {
    throw new Error('The custom icon needs a name of 1–80 characters.');
  }
  if (!Array.isArray(spec.parts) || !spec.parts.length || spec.parts.length > 32) {
    throw new Error('The custom icon needs 1–32 parts.');
  }
  const parts = spec.parts.map((entry) => {
    if (typeof entry?.d !== 'string' || entry.d.length > 10000 || !/^\s*[Mm][MmZzLlHhVvCcSsQqTtAa\d.eE,\s+\-]+$/.test(entry.d)) {
      throw new Error('Every part needs SVG path data in its d field.');
    }
    if (entry.follows !== undefined && typeof entry.follows !== 'boolean') {
      throw new Error('The follows field must be a boolean.');
    }
    return part(path(entry.d), readPivot(entry.pivot), entry.follows);
  });
  return {
    id: 'custom-' + createHash('sha256').update(source).digest('hex').slice(0, 12),
    name: spec.name.trim(),
    motion: spec.motion ?? 'hop',
    pivot: readPivot(spec.pivot),
    parts,
  };
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      list: { type: 'boolean' },
      spec: { type: 'string' },
      motion: { type: 'string' },
      stroke: { type: 'string', default: '2' },
      color: { type: 'string', default: '#c94828' },
      out: { type: 'string' },
    },
  });
  if (values.help || (process.argv.length === 2)) {
    console.log(usage);
    return;
  }
  if (values.list) {
    console.log('Icons: ' + icons.map(({ id }) => id).join(', '));
    console.log('Motions: ' + Object.keys(motions).join(', '));
    return;
  }
  if (positionals.length !== (values.spec ? 0 : 1)) {
    throw new Error('Choose one built-in icon or pass --spec <icon.json>.');
  }
  const icon = values.spec ? readSpec(values.spec) : icons.find(({ id }) => id === positionals[0]);
  if (!icon) throw new Error(`Unknown icon "${positionals[0]}". Run --list.`);
  const motion = values.motion ?? icon.motion;
  if (typeof motion !== 'string' || !Object.hasOwn(motions, motion)) {
    throw new Error(`Unknown motion "${motion}". Run --list.`);
  }
  const stroke = Number(values.stroke);
  if (!Number.isFinite(stroke) || stroke < 0.5 || stroke > 3) {
    throw new Error('Choose a stroke width from 0.5 to 3.');
  }
  if (!/^(?:currentColor|#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}))$/.test(values.color)) {
    throw new Error('Choose #RGB, #RRGGBB, or currentColor.');
  }
  const markup = exportSvg(icon, motion, stroke, values.color) + '\n';
  if (values.out) writeFileSync(values.out, markup, { flag: 'wx' });
  else process.stdout.write(markup);
}

try {
  main();
} catch (error) {
  console.error(`Outline Motion: ${error.message}`);
  process.exitCode = 1;
}

#!/usr/bin/env node
'use strict';

const { createHash } = require('node:crypto');
const { closeSync, openSync, readFileSync, unlinkSync, writeFileSync } = require('node:fs');
const { extname, join } = require('node:path');
const { parseArgs } = require('node:util');
const { icons, motions, triggers, part, path, svgFilename, exportSvg } = require('./renderer.js');

const usage = `Outline Motion

Usage:
  node generate.cjs --list
  node generate.cjs <icon> [options]
  node generate.cjs --spec <icon.json> [options]

Options:
  --list     Show the library and available presets
  --spec     Read a custom icon from JSON
  --motion   Override the icon's default motion
  --trigger  loop, hover, or click (default loop)
  --variant  outline, filled, or both (default outline)
  --stroke   Outline width in SVG units (default 2)
  --color    Hex color or currentColor (default #c94828)
  --out      Create one new .svg file (default stdout for a single variant)
  --out-dir  Write both variants to an existing directory`;

function readPivot(value) {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length !== 2 || !value.every(axis => Number.isFinite(axis) && axis >= 0 && axis <= 24)) {
    throw new Error('A pivot must contain two numbers between 0 and 24.');
  }
  return value;
}

function readParts(entries, field) {
  if (entries === undefined) return undefined;
  if (!Array.isArray(entries) || !entries.length || entries.length > 32) {
    throw new Error(`The ${field} field needs 1–32 parts.`);
  }
  return entries.map((entry) => {
    if (typeof entry?.d !== 'string' || entry.d.length > 10000 || !/^\s*[Mm][MmZzLlHhVvCcSsQqTtAa\d.eE,\s+\-]+$/.test(entry.d)) {
      throw new Error('Every part needs SVG path data in its d field.');
    }
    if (entry.follows !== undefined && typeof entry.follows !== 'boolean') {
      throw new Error('The follows field must be a boolean.');
    }
    return part(path(entry.d), readPivot(entry.pivot), entry.follows);
  });
}

function readSpec(file) {
  const source = readFileSync(file, 'utf8');
  const spec = JSON.parse(source);
  if (typeof spec?.name !== 'string' || !spec.name.trim() || spec.name.length > 80 || /[\x00-\x1f]/.test(spec.name)) {
    throw new Error('The custom icon needs a name of 1–80 characters.');
  }
  return {
    id: 'custom-' + createHash('sha256').update(source).digest('hex').slice(0, 12),
    name: spec.name.trim(),
    motion: spec.motion ?? 'hop',
    pivot: readPivot(spec.pivot),
    parts: readParts(spec.parts, 'parts'),
    filledParts: readParts(spec.filledParts, 'filledParts'),
  };
}

function writePair(files) {
  const created = [];
  try {
    for (const { file, markup } of files) {
      const handle = openSync(file, 'wx');
      created.push(file);
      try {
        writeFileSync(handle, markup);
      } finally {
        closeSync(handle);
      }
    }
  } catch (error) {
    for (const file of created) unlinkSync(file);
    throw error;
  }
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      list: { type: 'boolean' },
      spec: { type: 'string' },
      motion: { type: 'string' },
      trigger: { type: 'string', default: 'loop' },
      variant: { type: 'string', default: 'outline' },
      stroke: { type: 'string', default: '2' },
      color: { type: 'string', default: '#c94828' },
      out: { type: 'string' },
      'out-dir': { type: 'string' },
    },
  });
  if (values.help || (process.argv.length === 2)) {
    console.log(usage);
    return;
  }
  if (values.list) {
    console.log('Icons: ' + icons.map(({ id }) => id).join(', '));
    console.log('Motions: ' + Object.keys(motions).join(', '));
    console.log('Triggers: ' + triggers.join(', '));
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
  const { trigger, variant, 'out-dir': outputDirectory } = values;
  if (!triggers.includes(trigger)) throw new Error('Choose loop, hover, or click for --trigger.');
  if (!['outline', 'filled', 'both'].includes(variant)) {
    throw new Error('Choose outline, filled, or both for --variant.');
  }
  if (variant === 'both') {
    if (!outputDirectory || values.out !== undefined) throw new Error('Use --out-dir with --variant both.');
    const files = ['outline', 'filled'].map(style => ({
      file: join(outputDirectory, svgFilename(icon, motion, style, true, trigger)),
      markup: exportSvg(icon, motion, stroke, values.color, style, trigger) + '\n',
    }));
    writePair(files);
    for (const { file } of files) console.log(file);
    return;
  }
  if (outputDirectory !== undefined) throw new Error('Use --out to save a single variant.');
  if (values.out !== undefined && extname(values.out).toLowerCase() !== '.svg') {
    throw new Error('--out requires a filename ending in .svg. Use --motion static for a still SVG.');
  }
  const markup = exportSvg(icon, motion, stroke, values.color, variant, trigger) + '\n';
  if (values.out) writeFileSync(values.out, markup, { flag: 'wx' });
  else process.stdout.write(markup);
}

try {
  main();
} catch (error) {
  console.error(`Outline Motion: ${error.message}`);
  process.exitCode = 1;
}

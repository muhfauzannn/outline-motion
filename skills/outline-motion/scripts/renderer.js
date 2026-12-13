const outlineMotion = (function () {
  'use strict';

  const path = (d) => `<path d="${d}"/>`;
  const circle = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
  const rect = (x, y, width, height, rx) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}"/>`;
  const part = (shape, pivot, follows = false) => ({ shape, pivot, follows });
  const icons = [
    { id: 'bell', name: 'Bell', tags: 'notification alarm ring', motion: 'ring', pivot: [12, 5], parts: [
      part(path('M6 10a6 6 0 0 1 12 0v3c0 2 .7 3.3 1.5 4h-15C5.3 16.3 6 15 6 13z')),
      part(path('M10 20q2 2 4 0'), [12, 17], true),
    ] },
    { id: 'heart', name: 'Heart', tags: 'love favorite like', motion: 'hop', parts: [
      part(path('M12 20 5.5 14C1 9.8 4 4.5 8 5c1.6 0 3 .8 4 2.2C13 5.8 14.4 5 16 5c4-.5 7 4.8 2.5 9z')),
    ] },
    { id: 'lock', name: 'Lock', tags: 'secure password padlock', motion: 'clasp', parts: [
      part(path('M8 11V8a4 4 0 0 1 8 0v3'), [8, 11], true),
      part(rect(5, 11, 14, 9, 2)),
      part(path('M12 15v1')),
    ] },
    { id: 'send', name: 'Send', tags: 'plane mail arrow', motion: 'drift', parts: [
      part(path('m4 10 16-6-6 16-3-7zm7 3 5-5')),
    ] },
    { id: 'sparkles', name: 'Sparkles', tags: 'magic stars shine', motion: 'sparkle', parts: [
      part(path('M9 5q.8 5.2 5.5 6.5Q9.8 12.8 9 18q-.8-5.2-5.5-6.5Q8.2 10.2 9 5z'), [9, 11.5]),
      part(path('M18 4v5m-2.5-2.5h5M17.5 15v4m-2-2h4'), [18, 11], true),
    ] },
    { id: 'coin', name: 'Coin', tags: 'money token cash', motion: 'bounce', parts: [
      part(circle(12, 12, 7.5)),
      part(path('M12 8.5v7'), [12, 12], true),
    ] },
    { id: 'bookmark', name: 'Bookmark', tags: 'save ribbon flag', motion: 'hop', parts: [
      part(path('M7 4h10a1 1 0 0 1 1 1v14l-6-3.5L6 19V5a1 1 0 0 1 1-1z')),
    ] },
    { id: 'message', name: 'Message', tags: 'chat comment bubble', motion: 'hop', parts: [
      part(path('M7 5h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6l-5 3v-3.2A3 3 0 0 1 4 14V8a3 3 0 0 1 3-3z')),
      part(path('M8 9.5h8M8 13h5'), [12, 12], true),
    ] },
    { id: 'pen', name: 'Pen', tags: 'pencil edit write draw', motion: 'draw', parts: [
      part(path('m5 15 9-9 4 4-9 9-4 1zm8-8 2-2a2.8 2.8 0 0 1 4 4l-2 2')),
      part(path('M12 20h7')),
    ] },
    { id: 'search', name: 'Search', tags: 'magnify lens find', motion: 'drift', parts: [
      part(circle(10.5, 10.5, 5.5) + path('m14.5 14.5 4.5 4.5')),
    ] },
    { id: 'cloud', name: 'Cloud', tags: 'weather sky', motion: 'drift', parts: [
      part(path('M6.5 17.5a3.5 3.5 0 0 1 0-7h.9a5.2 5.2 0 0 1 10.1 1A3 3 0 1 1 18 17.5z')),
    ] },
    { id: 'check', name: 'Check', tags: 'tick complete done success', motion: 'draw', parts: [
      part(path('m5 12 4.5 4.5L19 7')),
    ] },
  ];

  // Key poses and cubic Bézier handles adapted from the MIT-licensed fun-isometric
  // presets by Kelvin Adithya, https://skills.klvn.dev/fun-isometric.
  // The source uses 60 fps. Keep the timing and ease, and tune distances for 24 units.
  const easy = [.333, 0, .667, 1];
  const soft = [.2, 0, 0, 1];
  const slam = [1, 0, .8, 1];
  const jiggle = [[0, 0, easy], [46, 20, easy], [71, 11, easy], [100, 19, easy],
    [124, -3, easy], [148, 5, easy], [177, 0]];
  const hopTurn = [[0, 0, [.44, 0, .42, 1]], [36, 9, [.42, 0, .44, 1]],
    [54, -4, [.59, 0, .66, 1]], [72, 2, [.37, 0, .51, 1]], [94, 0]];
  const hopTravel = [[0, [0, 0], [.64, 0, .47, 1]], [36, [7, -24.25], [.59, 0, .52, 1]],
    [54, [-7.25, 23.25], [.24, 0, .16, 1]], [88, [0, 0]]];
  const bounceTravel = [
    [0, [0, 0]], [11, [11.24, -14.24]], [24, [6.02, -7.63]], [37, [8.6, -10.9]],
    [49, [7.35, -9.32]], [62, [7.87, -9.97]], [79, [7.19, -8.98]],
    [93, [-3.48, 4.4]], [110, [1.74, -2.21]], [126, [-.84, 1.06]],
    [142, [.41, -.52]], [158, [-.11, .13]], [175, [0, 0]],
  ].map(([frame, value]) => [frame, value, easy]);
  const turn = (keys, amount = 1, delay = 0) => ({ property: 'rotate', keys, amount, delay });
  const travel = (keys, amount, delay = 0) => ({ property: 'translate', keys, amount, delay });

  const motions = {
    ring: { label: 'Ring', frames: 190,
      root: [turn(jiggle, .85), travel([[46, [0, 0], soft], [71, [11.8, 0], [.2, 0, .67, 1]], [100, [0, 0]]], .073)],
      detail: [turn(jiggle, -.58, 6)] },
    hop: { label: 'Hop', frames: 142, root: [turn(hopTurn, .8), travel(hopTravel, .069)],
      detail: [turn(hopTurn, -.38, 5)] },
    clasp: { label: 'Clasp', frames: 130,
      root: [travel([[10, [0, 0], [.31, 0, .12, 1]], [48, [-8.13, -12.37]], [61, [-8.13, -12.37], [.83, 0, .49, 1]],
        [85, [9.75, 14.12], [.46, 0, .33, 1]], [112, [0, 0]]], .065)],
      detail: [
        turn([[8, 0, soft], [38, -33], [54, -33, slam], [84, 0]], .71),
        travel([[8, [0, 0], soft], [38, [-6, -16]], [54, [-6, -16], slam], [84, [0, 0]]], .025),
      ] },
    drift: { label: 'Drift', frames: 180,
      root: [
        turn([[0, 0, [.6, 0, .58, 1]], [48, 3.12, [.68, 0, .44, .37]], [110, 6.97, [.34, 0, .3, 1]], [156, 0]]),
        travel([[0, [0, 0], easy], [44, [28.5, 0], [.33, 0, .68, .75]], [76, [-28.09, 0], [.33, 2.85, .72, 2.83]],
          [106, [-33, 0], [.34, .26, .64, .71]], [135, [7.64, 0], [.27, -1.41, .48, 1]], [170, [0, 0]]], .037),
        travel([[0, [0, 0], easy], [34, [0, -20.07], easy], [82, [0, -7.42], easy],
          [122, [0, -25.55], [.33, 0, .43, 1]], [167, [0, 0]]], .061),
      ] },
    sparkle: { label: 'Sparkle', frames: 148, root: [],
      detail: [turn([[0, 0, [.13, 0, 0, 1]], [42, 45.89, [1, 0, .81, 1]], [84, 0]], .25, 8),
        { property: 'scale', keys: [[0, 1, [.13, 0, 0, 1]], [42, 1.08, [1, 0, .81, 1]], [84, 1]], amount: 1, delay: 8 }] },
    bounce: { label: 'Bounce', frames: 196,
      root: [travel(bounceTravel, .084), { property: 'scale', keys: [[0, 1, [.47, 0, .33, 1]],
        [11, 1.03, [.45, 0, .69, 1]], [31, 1]], amount: 1 }],
      detail: [travel(bounceTravel, -.024, 6)] },
    draw: { label: 'Draw', frames: 148 },
    static: { label: 'Still', frames: 0 },
  };

  const escape = (value) => value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
  const number = (value) => Number(value.toFixed(5));
  const geometry = (icon) => icon.parts.map(({ shape }) => shape).join('\n');
  const svg = (icon, stroke, color, inside, decorative = false) => {
    const access = decorative ? 'aria-hidden="true"' : `role="img" aria-label="${escape(icon.name)}"`;
    const title = decorative ? '' : `  <title>${escape(icon.name)}</title>\n`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" ${access}>\n${title}${inside}\n</svg>`;
  };

  function exportSvg(icon, preset, stroke, color) {
    const motion = motions[preset];
    if (!motion.frames) return svg(icon, stroke, color, geometry(icon));

    const prefix = `om-${icon.id}-${preset}`;
    const duration = number(motion.frames / 60);
    const rules = [];
    const names = [];
    function animate(keys, declarations, base = '') {
      const name = `${prefix}-${names.length}`;
      names.push(name);
      const poses = keys.map(([frame, value, ease]) => {
        const timing = ease ? ` animation-timing-function: cubic-bezier(${ease.join(',')});` : '';
        return `      ${number(frame * 100 / motion.frames)}% { ${declarations(value)}${timing} }`;
      });
      rules.push(`    .${name} { ${base}animation: ${name} ${duration}s linear infinite; }`);
      rules.push(`    @keyframes ${name} {\n${poses.join('\n')}\n    }`);
      return name;
    }

    function rig(body, tracks, pivot) {
      return tracks.reduce((content, { property, keys, amount, delay = 0 }) => {
        const shifted = keys.map(([frame, value, ease]) => [frame + delay, value, ease]);
        const first = shifted[0];
        const last = shifted.at(-1);
        if (first[0] > 0) shifted.unshift([0, first[1]]);
        if (last[0] < motion.frames) shifted.push([motion.frames, last[1]]);
        const declarations = (value) => {
          if (property === 'translate') {
            return `translate: ${value.map((axis) => `${number(axis * amount)}px`).join(' ')};`;
          }
          const unit = property === 'rotate' ? 'deg' : '';
          return `${property}: ${number(value * amount)}${unit};`;
        };
        const origin = `transform-box: view-box; transform-origin: ${pivot[0]}px ${pivot[1]}px; `;
        return `<g class="${animate(shifted, declarations, origin)}">${content}</g>`;
      }, body);
    }

    let body;
    if (preset === 'draw') {
      let index = 0;
      body = geometry(icon).replace(/<(path|circle|ellipse|line|rect|polygon|polyline)\b/g, (_, tag) => {
        const slot = Math.min(index++, 5) * 5;
        const keys = [[0, 0], [28 + slot, 0, [.3, 0, .1, 1]], [43 + slot, 1],
          [77 + slot, 1, [.9, 0, .7, 1]], [92 + slot, 0], [motion.frames, 0]];
        const name = animate(keys, (value) => `stroke-dashoffset: ${value};`, 'stroke-dasharray: 1 1; ');
        return `<${tag} class="${name}" pathLength="1"`;
      });
    } else {
      const pivot = icon.pivot ?? [12, 12];
      const hasDetail = icon.parts.some(({ follows }) => follows);
      body = icon.parts.map((part) => part.follows && motion.detail
        ? rig(part.shape, motion.detail, part.pivot ?? pivot)
        : part.shape).join('\n');
      const tracks = motion.root.length || hasDetail ? motion.root : motion.detail;
      body = rig(body, tracks, pivot);
    }
    const reduced = `    @media (prefers-reduced-motion: reduce) {\n      ${names.map((name) => `.${name}`).join(', ')} { animation: none; stroke-dasharray: none; }\n    }`;
    return svg(icon, stroke, color, `  <!-- Motion adapted from fun-isometric by Kelvin Adithya. -->\n  <style>\n${rules.join('\n')}\n${reduced}\n  </style>\n  ${body}`);
  }
  return { icons, motions, part, path, escape, number, geometry, svg, exportSvg };
})();

if (typeof module === 'object' && module.exports) module.exports = outlineMotion;

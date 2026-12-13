const outlineMotion = (function (iconScenes) {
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

  // Solid silhouettes share the outline rig. Compound paths cut out interior details.
  const filledIcons = {
    bell: [
      part(path('M12 3.5a7 7 0 0 1 7 7v2.3c0 1.6.5 2.7 1.4 3.6.6.6.2 1.6-.7 1.6H4.3c-.9 0-1.3-1-.7-1.6.9-.9 1.4-2 1.4-3.6v-2.3a7 7 0 0 1 7-7z')),
      part(path('M9.5 19h5a2.5 2.5 0 0 1-5 0z'), [12, 17], true),
    ],
    heart: [part(path('M12 21 4.8 14.3C.4 10.2 2.8 4 7.7 4c1.7 0 3.2.8 4.3 2.1C13.1 4.8 14.6 4 16.3 4c4.9 0 7.3 6.2 2.9 10.3z'))],
    lock: [
      part(path('M7 12V8a5 5 0 0 1 10 0v4h-2V8a3 3 0 0 0-6 0v4z'), [8, 11], true),
      part(path('M6 10.5h12a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6.5a2 2 0 0 1 2-2zM12 13.5a1.4 1.4 0 0 0-.8 2.55v1.2a.8.8 0 0 0 1.6 0v-1.2a1.4 1.4 0 0 0-.8-2.55z')),
    ],
    send: [part(path('M3.5 9.5 19.7 3c.8-.3 1.6.4 1.3 1.2l-6.5 16.3c-.3.8-1.4.9-1.8.1l-2.8-6.5 6.7-6.7a.8.8 0 0 0-1.1-1.1l-6.7 6.7-5.3-1.8a.9.9 0 0 1 0-1.7z'))],
    sparkles: [
      part(path('M8.2 5.2a.8.8 0 0 1 1.6 0c.7 3.1 2 4.7 4.8 5.5a.8.8 0 0 1 0 1.6c-2.8.8-4.1 2.4-4.8 5.5a.8.8 0 0 1-1.6 0c-.7-3.1-2-4.7-4.8-5.5a.8.8 0 0 1 0-1.6c2.8-.8 4.1-2.4 4.8-5.5z'), [9, 11.5]),
      part(path('M18 3.8q.7 2 2.7 2.7Q18.7 7.2 18 9.2q-.7-2-2.7-2.7 2-.7 2.7-2.7zM17.5 14.7q.6 1.7 2.3 2.3-1.7.6-2.3 2.3-.6-1.7-2.3-2.3 1.7-.6 2.3-2.3z'), [18, 11], true),
    ],
    coin: [part(path('M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 1 1 0-17zM11 9a1 1 0 1 1 2 0v6a1 1 0 1 1-2 0z'))],
    bookmark: [part(path('M7 3h10a2 2 0 0 1 2 2v14a1 1 0 0 1-1.5.85L12 16.5l-5.5 3.35A1 1 0 0 1 5 19V5a2 2 0 0 1 2-2z'))],
    message: [part(path('M7 4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-5.7l-4.8 2.8A1 1 0 0 1 5 20v-2.5A4 4 0 0 1 3 14V8a4 4 0 0 1 4-4zm1 4.5a.8.8 0 1 0 0 1.6h8a.8.8 0 1 0 0-1.6zm0 3.4a.8.8 0 1 0 0 1.6h5a.8.8 0 1 0 0-1.6z'))],
    pen: [
      part(path('m4 15.2 8.8-8.8 4.8 4.8-8.8 8.8-4.1.9a.8.8 0 0 1-.9-.9zM14 5.2l1-1a3.4 3.4 0 0 1 4.8 4.8l-1 1z')),
      part(rect(12, 19.2, 7.5, 1.6, .8)),
    ],
    search: [part(path('M10.5 4a6.5 6.5 0 0 1 5.3 10.3l4 4a1.1 1.1 0 0 1-1.5 1.5l-4-4A6.5 6.5 0 1 1 10.5 4zm0 2.3a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4z'))],
    cloud: [part(path('M6.7 18a4 4 0 0 1-.6-7.95 6 6 0 0 1 11.75 1.05A3.45 3.45 0 0 1 17.6 18z'))],
    check: [part(path('M4.2 11.2a1.1 1.1 0 0 1 1.6 0l3.7 3.7 8.7-8.7a1.1 1.1 0 0 1 1.6 1.6l-9.5 9.5a1.1 1.1 0 0 1-1.6 0l-4.5-4.5a1.1 1.1 0 0 1 0-1.6z'))],
  };
  for (const icon of icons) {
    icon.filledParts = filledIcons[icon.id];
    icon.motion = 'icon';
  }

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
    icon: { label: 'Icon animation', frames: 156 },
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
  const geometry = (icon, variant = 'outline') => (variant === 'filled' ? icon.filledParts : icon.parts)
    .map(({ shape }) => shape).join('\n');
  const svg = (icon, stroke, color, inside, decorative = false, variant = 'outline', trigger = 'loop') => {
    const role = trigger === 'click' ? 'button' : 'img';
    const interactive = trigger === 'loop' ? '' : ` tabindex="0" data-outline-motion="${trigger}"`;
    const access = decorative ? 'aria-hidden="true"' : `role="${role}" aria-label="${escape(icon.name)}"${interactive}`;
    const title = decorative ? '' : `  <title>${escape(icon.name)}</title>\n`;
    const paint = variant === 'filled' ? `fill="${color}" fill-rule="evenodd" stroke="none"`
      : `fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" ${paint} ${access}>\n${title}${inside}\n</svg>`;
  };

  function svgFilename(icon, preset, variant, labelOutline = false, trigger = 'loop') {
    const label = icon.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || icon.id;
    const suffix = variant === 'filled' || labelOutline ? `-${variant}` : '';
    const activation = trigger === 'loop' || preset === 'static' ? '' : `-${trigger}`;
    return `${label}-${preset}${suffix}${activation}.svg`;
  }

  function bindTrigger(svg) {
    if (svg.hasAttribute('data-outline-motion-bound')) return;
    svg.setAttribute('data-outline-motion-bound', '');
    const native = [...svg.querySelectorAll('animate')];
    const reduced = svg.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)');
    function replay() {
      if (reduced.matches) return;
      if (native.length) {
        for (const animation of native) animation.beginElement();
        return;
      }
      for (const animation of svg.getAnimations({ subtree: true })) {
        animation.currentTime = 0;
        animation.play();
      }
    }
    if (svg.getAttribute('data-outline-motion') === 'hover') {
      let hovered = false;
      let focused = false;
      function update() {
        const active = hovered || focused;
        if (active === svg.hasAttribute('data-outline-motion-active')) return;
        svg.toggleAttribute('data-outline-motion-active', active);
        if (active) replay();
        else for (const animation of native) animation.endElement();
      }
      svg.addEventListener('pointerenter', (event) => {
        hovered = event.pointerType !== 'touch';
        update();
      });
      svg.addEventListener('pointerleave', () => { hovered = false; update(); });
      svg.addEventListener('focus', () => { focused = svg.matches(':focus-visible'); update(); });
      svg.addEventListener('blur', () => { focused = false; update(); });
      return;
    }
    svg.addEventListener('click', replay);
    svg.addEventListener('keydown', (event) => {
      if (!['Enter', ' '].includes(event.key) || event.repeat) return;
      event.preventDefault();
      replay();
    });
  }

  const triggers = ['loop', 'hover', 'click'];

  function triggerScript() {
    return `\n  <script><![CDATA[(function () {\n    ${bindTrigger.toString()}\n    document.querySelectorAll('svg[data-outline-motion="click"], svg[data-outline-motion="hover"]').forEach((svg) => {
      if (svg.getAttribute('data-outline-motion') === 'click' || svg.querySelector('animate')) bindTrigger(svg);
    });\n  })();]]></script>`;
  }

  function interactiveRules(trigger) {
    if (trigger === 'loop') return '';
    const selector = `svg[data-outline-motion="${trigger}"]`;
    const cursor = trigger === 'click' ? `\n    ${selector} { cursor: pointer; }` : '';
    return `\n    ${selector}:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }${cursor}`;
  }

  function authoredSvg(icon, parts, variant, trigger, stroke, color) {
    const scene = iconScenes[icon.id]?.(variant === 'filled') ?? parts;
    if (!scene.some(part => part.poses?.length)) {
      throw new Error(`Icon animation for the ${variant} variant needs at least one path with poses.`);
    }
    const duration = motions.icon.frames / 60;
    const run = trigger === 'loop' ? 'begin="0s" repeatCount="indefinite"' : 'begin="indefinite"';
    const prefix = `om-${icon.id}-${variant}-${trigger}-scene`;

    function animateAttribute(name, start, keys) {
      if (!keys?.length) return '';
      const timeline = [...keys];
      if (timeline[0][0] > 0) timeline.unshift([0, start]);
      if (timeline.at(-1)[0] < 100) timeline.push([100, start]);
      const times = timeline.map(([time]) => number(time / 100)).join(';');
      const values = timeline.map(([, value]) => value).join(';');
      const splines = timeline.slice(1).map(() => '0.333 0 0.667 1').join(';');
      return `<animate attributeName="${name}" dur="${duration}s" ${run} calcMode="spline" keyTimes="${times}" keySplines="${splines}" values="${values}"/>`;
    }

    function draw(part, animate) {
      const opacity = part.opacity ? (part.opacity[0][0] === 0 ? part.opacity[0][1] : 0) : 1;
      if (!animate && opacity === 0) return '';
      let paint = '';
      if (part.stroke === 0) paint = ` fill="${color}" stroke="none"`;
      else if (part.stroke) {
        paint = ` fill="none" stroke="${color}" stroke-width="${part.stroke}" stroke-linecap="round" stroke-linejoin="round"`;
      }
      const tracks = animate ? animateAttribute('d', part.d, part.poses) + animateAttribute('opacity', opacity, part.opacity) : '';
      const visibility = opacity === 1 ? '' : ` opacity="${opacity}"`;
      return `<path d="${part.d}"${paint}${visibility}>${tracks}</path>`;
    }

    const moving = scene.map(part => draw(part, true)).join('\n    ');
    const rest = scene.map(part => draw(part, false)).filter(Boolean).join('\n    ');
    const script = trigger === 'loop' ? '' : triggerScript();
    return svg(icon, stroke, color, `  <style>
    .${prefix}-still { display: none; }${interactiveRules(trigger)}
    @media (prefers-reduced-motion: reduce) {
      .${prefix}-moving { display: none; }
      .${prefix}-still { display: inline; }
    }
  </style>
  <g class="${prefix}-moving">
    ${moving}
  </g>
  <g class="${prefix}-still" aria-hidden="true">
    ${rest}
  </g>${script}`, false, variant, trigger);
  }

  function exportSvg(icon, preset, stroke, color, variant = 'outline', trigger = 'loop') {
    const motion = motions[preset];
    const filled = variant === 'filled';
    const parts = filled ? icon.filledParts : icon.parts;
    if (!parts?.length) throw new Error(`This icon needs ${variant} geometry.`);
    if (!motion.frames) return svg(icon, stroke, color, geometry(icon, variant), false, variant);
    if (preset === 'icon') return authoredSvg(icon, parts, variant, trigger, stroke, color);
    const wrap = (inside) => svg(icon, stroke, color, inside, false, variant, trigger);

    const triggerSuffix = trigger === 'loop' ? '' : `-${trigger}`;
    const prefix = `om-${icon.id}-${preset}${filled ? '-filled' : ''}${triggerSuffix}`;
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
      if (trigger === 'hover') {
        const hover = ':where(svg[data-outline-motion="hover"]:hover)';
        const focus = ':where(svg[data-outline-motion="hover"]:focus-visible)';
        const declaration = `${base}animation: ${name} ${duration}s linear 1;`;
        rules.push(`    @media (any-hover: hover) { ${hover} .${name} { ${declaration} } }`);
        rules.push(`    ${focus} .${name} { ${declaration} }`);
      } else {
        const playback = trigger === 'click' ? '1 both paused' : 'infinite';
        rules.push(`    .${name} { ${base}animation: ${name} ${duration}s linear ${playback}; }`);
      }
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
      body = geometry(icon, variant).replace(/<(path|circle|ellipse|line|rect|polygon|polyline)\b/g, (_, tag) => {
        const slot = Math.min(index++, 5) * 5;
        const keys = [[0, 0], [28 + slot, 0, [.3, 0, .1, 1]], [43 + slot, 1],
          [77 + slot, 1, [.9, 0, .7, 1]], [92 + slot, 0], [motion.frames, 0]];
        if (filled) {
          const name = animate(keys, (value) => `clip-path: inset(0 ${value * 100}% 0 0) fill-box;`);
          return `<${tag} class="${name}"`;
        }
        const name = animate(keys, (value) => `stroke-dashoffset: ${value};`, 'stroke-dasharray: 1 1; ');
        return `<${tag} class="${name}" pathLength="1"`;
      });
    } else {
      const pivot = icon.pivot ?? [12, 12];
      const hasDetail = parts.some(({ follows }) => follows);
      body = parts.map((part) => part.follows && motion.detail
        ? rig(part.shape, motion.detail, part.pivot ?? pivot)
        : part.shape).join('\n');
      const tracks = motion.root.length || hasDetail ? motion.root : motion.detail;
      body = rig(body, tracks, pivot);
    }
    if (trigger !== 'loop') rules.push(interactiveRules(trigger).trimEnd());
    const reduced = `    @media (prefers-reduced-motion: reduce) {\n      ${names.map((name) => `.${name}`).join(', ')} { animation: none; stroke-dasharray: none; }\n    }`;
    const script = trigger === 'click' ? triggerScript() : '';
    return wrap(`  <!-- Motion adapted from fun-isometric by Kelvin Adithya. -->\n  <style>\n${rules.join('\n')}\n${reduced}\n  </style>\n  ${body}${script}`);
  }
  return { icons, motions, triggers, part, path, escape, number, geometry, svg, svgFilename, exportSvg, bindTrigger };
})(typeof module === 'object' && module.exports ? require('./icon-motion.js') : iconMotion);

if (typeof module === 'object' && module.exports) module.exports = outlineMotion;

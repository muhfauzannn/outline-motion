const iconMotion = (function () {
  'use strict';

  const pose = (draw, value, keys, extra) => ({
    d: draw(value),
    poses: keys.map(([time, state]) => [time, draw(state)]),
    ...extra,
  });
  const trace = (d, poses, extra) => ({ d, poses, ...extra });
  const still = d => ({ d });
  const accent = (opacity, stroke = 1.4) => ({ opacity, stroke });
  const blink = (start, peak, end) => [[start, 0], [peak, 1], [end, 0]];
  const line = ([x1, y1, x2, y2]) => `M${x1} ${y1}L${x2} ${y2}`;
  const ellipse = ([x, y, rx, ry]) =>
    `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`;

  // Bell pulls the clapper to one side, then throws two pairs of sound waves.
  function bell(filled) {
    const body = filled
      ? 'M12 3.5a6.5 6.5 0 0 1 6.5 6.5v2.5q0 2.5 1.6 4.2a.8.8 0 0 1-.6 1.3h-15a.8.8 0 0 1-.6-1.3q1.6-1.7 1.6-4.2V10A6.5 6.5 0 0 1 12 3.5z'
      : 'M6 10a6 6 0 0 1 12 0v2.5c0 2 .5 3.5 1.5 4.5h-15c1-1 1.5-2.5 1.5-4.5z';
    const clapper = x => filled ? `M${x - 2} 19h4q-.6 2.2-2 2.2t-2-2.2z` : `M${x - 1.5} 19.7q1.5 1.6 3 0`;
    const wave = (side, start) => pose(
      ([x, height]) => `M${12 + side * x} ${8 - height}q${side * height} ${height} 0 ${2 * height}`,
      [6.4, 0], [[start, [6.4, 0]], [start + 11, [8, 1.8]], [start + 24, [9.3, 2.5]]],
      accent(blink(start, start + 11, start + 24)),
    );
    return [still(body), pose(clapper, 12, [[10, 10], [23, 14.1], [36, 10.6], [48, 12.7], [59, 12]]),
      wave(-1, 13), wave(1, 22), wave(-1, 34), wave(1, 41)];
  }

  // Two contractions change the heart's actual lobes and tip.
  function heart(filled) {
    const shape = ([x, top, bottom]) => `M12 ${bottom}C10 ${bottom - 2} ${x} 15 ${x} 9.5C${x} ${top} 9 ${top - 1} 12 ${top + 2}C15 ${top - 1} ${24 - x} ${top} ${24 - x} 9.5C${24 - x} 15 14 ${bottom - 2} 12 ${bottom}Z`;
    return [
      pose(shape, filled ? [3, 4.5, 21] : [4, 5, 20], [
        [9, [5.4, 5.8, 19]], [18, [2.3, 4.4, 21]], [29, [4.4, 5.4, 19.5]],
        [37, [3, 4.8, 20.7]], [53, filled ? [3, 4.5, 21] : [4, 5, 20]],
      ]),
      pose(line, [12, 3.5, 12, 3.5], [[14, [12, 3.5, 12, 3.5]], [23, [12, 2.8, 12, 1.6]]], accent(blink(14, 22, 30))),
    ];
  }

  // The left leg stays attached while the right leg lifts out of the lock.
  function lock(filled) {
    const shackle = ([c1y, c2x, c2y, endX, endY, tipX, tipY]) =>
      `M8 11V8C8 ${c1y} ${c2x} ${c2y} ${endX} ${endY}L${tipX} ${tipY}`;
    const closed = [2.7, 16, 2.7, 16, 8, 16, 11];
    const open = [4.1, 13.3, 1, 17.1, 4.4, 19.4, 6.5];
    const body = filled
      ? 'M6 10.5h12q2 0 2 2V19q0 2-2 2H6q-2 0-2-2v-6.5q0-2 2-2zM12 13.7a1.2 1.2 0 0 0-.7 2.2v1.3a.7.7 0 1 0 1.4 0v-1.3a1.2 1.2 0 0 0-.7-2.2z'
      : 'M7 11H17Q19 11 19 13V18Q19 20 17 20H7Q5 20 5 18V13Q5 11 7 11Z M12 14.7v1.6';
    return [
      pose(shackle, closed, [[10, closed], [22, open], [41, open], [54, closed],
        [60, [2.7, 15.9, 2.5, 16, 7.7, 16, 10.2]], [68, closed]], filled ? { stroke: 2.35 } : {}),
      still(body),
      pose(line, [18, 3, 18, 3], [[17, [18, 3, 18, 3]], [23, [19.3, 2.9, 21, 1.8]]], accent(blink(17, 23, 35))),
    ];
  }

  function send(filled) {
    const plane = ([x, y, tip]) => filled
      ? `M${3.8 + x} ${10 + y}L${19 + x + tip} ${4.5 + y}L${13.6 + x} ${20 + y}L${11 + x} ${13 + y}L${16.7 + x} ${7.8 + y}L${10.2 + x} ${12 + y}Z`
      : `M${4.2 + x} ${10 + y}L${19 + x + tip} ${4.5 + y}L${13.6 + x} ${20 + y}L${11 + x} ${13 + y}Z M${11 + x} ${13 + y}L${15.8 + x} ${8.6 + y}`;
    return [
      pose(plane, [0, 0, 0], [[10, [-1.2, 1.4, -.4]], [26, [2.1, -2.4, .8]], [39, [1.1, -1.3, 0]], [63, [0, 0, 0]]]),
      pose(line, [5, 16, 5, 16], [[12, [6.5, 15, 6.5, 15]], [28, [3.3, 18.7, 8.9, 13.3]], [40, [2.5, 19.5, 4.4, 17.6]]], accent(blink(12, 28, 43))),
      pose(line, [8.5, 20, 8.5, 20], [[19, [8.5, 20, 8.5, 20]], [33, [6.4, 21.3, 10, 17.7]]], accent(blink(19, 33, 47))),
    ];
  }

  function sparkles() {
    const star = (x, y, phase, radius) => pose(
      ([w, h]) => `M${x} ${y - h}Q${x + w * .25} ${y - h * .25} ${x + w} ${y}Q${x + w * .25} ${y + h * .25} ${x} ${y + h}Q${x - w * .25} ${y + h * .25} ${x - w} ${y}Q${x - w * .25} ${y - h * .25} ${x} ${y - h}Z`,
      [radius, radius], [[phase, [radius, radius]], [phase + 8, [radius * .34, radius * .58]],
        [phase + 19, [radius * 1.1, radius * 1.36]], [phase + 30, [radius, radius]]],
    );
    return [star(9, 12, 3, 4.5), star(18.5, 6.4, 14, 1.8), star(18, 17.4, 26, 1.8)];
  }

  // The coin turns edge-on and reveals a stripe on the other face.
  function coin(filled) {
    const face = ([x, rx]) => {
      const rim = ellipse([x, 12, rx, 7.6]);
      return filled ? rim + ellipse([x, 12, rx * .14, 3.2]) : rim;
    };
    const edge = ([x, rx]) => ellipse([x, 12, rx, 7.6]);
    return [
      pose(edge, [12, 7.6], [[11, [12, 7.6]], [24, [13, 2.5]], [37, [11, 5.2]], [50, [12, 7.6]]],
        { ...accent([[11, 0], [24, 1], [42, 0]]), stroke: 1 }),
      pose(face, [12, 7.6], [[10, [12, 7.6]], [24, [11.7, 1.1]], [40, [12.4, 7.6]], [55, [12, 7.6]]]),
      ...(!filled ? [pose(line, [12, 9, 12, 15], [[24, [11.7, 11, 11.7, 13]], [40, [12.4, 9, 12.4, 15]]],
        { opacity: [[0, 1], [16, 1], [24, 0], [32, 1]] })] : []),
    ];
  }

  function bookmark() {
    const ribbon = ([tip, notch]) => `M7 4H17Q18 4 18 5V${tip}L12 ${notch}L6 ${tip}V5Q6 4 7 4Z`;
    return [
      pose(ribbon, [19.5, 16], [[13, [14, 17.5]], [24, [13, 16.4]], [40, [20.5, 14.8]], [56, [19.5, 16]]]),
      pose(line, [8.5, 10, 8.5, 10], [[20, [8.5, 10, 8.5, 10]], [31, [8.5, 10, 15.5, 10]]], accent(blink(20, 31, 44))),
    ];
  }

  function message(filled) {
    const bubble = 'M7 5H17Q20 5 20 8V14Q20 17 17 17H11L5.5 20V16.5Q4 15.8 4 14V8Q4 5 7 5Z';
    const rest = [11, .85];
    const frames = [[0, rest], [9, [8.8, 1.12]], [18, [11.7, .65]], [26, rest]];
    const points = [[8, 8], [12, 16], [16, 24]];
    const dot = (x, [y, r]) => ellipse([x, y, r, r]);
    if (!filled) return [still(bubble), ...points.map(([x, delay]) => pose(
      state => dot(x, state), rest, frames.map(([time, state]) => [time + delay, state]), { stroke: 0 },
    ))];

    function dotAt(x, time) {
      const next = frames.findIndex(([end]) => end > time);
      if (next <= 0) return dot(x, rest);
      const [from, start] = frames[next - 1];
      const [to, end] = frames[next];
      const fraction = (time - from) / (to - from);
      return dot(x, start.map((value, index) => value + (end[index] - value) * fraction));
    }
    const times = [...new Set(points.flatMap(([, delay]) => frames.map(([time]) => time + delay)))].sort((a, b) => a - b);
    const typing = time => bubble + points.map(([x, delay]) => dotAt(x, time - delay)).join('');
    return [trace(typing(0), times.map(time => [time, typing(time)]))];
  }

  function pen(filled) {
    const nib = ([x, y, length]) => `M${x} ${y}L${x + 1.2} ${y - 4.5}L${x + length - 4.5} ${y - length}Q${x + length - 2.5} ${y - length - 1.8} ${x + length - .6} ${y - length + .3}Q${x + length + 1.5} ${y - length + 2.4} ${x + length} ${y - length + 4.1}L${x + 4.1} ${y - 1.1}Z`;
    const ink = ([end, arch]) => `M5 19Q${(5 + end) * .5} ${arch} ${end} 19`;
    return [
      pose(ink, [5, 19], [[12, [5, 19]], [28, [9, 17.5]], [40, [14, 16.8]], [55, [18, 17.5]], [71, [18, 17.5]]],
        { ...accent([[12, 0], [22, 1], [66, 1], [79, 0]]), stroke: 1.6 }),
      pose(nib, [5, 19, 14], [[12, [5, 19, 12]], [28, [9, 19, 11]], [40, [14, 19, 7]], [55, [18, 19, 3.8]], [63, [15, 14, 6]], [82, [5, 19, 14]]],
        filled ? {} : { stroke: 1.7 }),
    ];
  }

  function search(filled) {
    const lens = ([x, y, r]) => filled
      ? ellipse([x, y, r, r]) + ellipse([x, y, r - 2, r - 2])
      : ellipse([x, y, r, r]);
    return [
      pose(lens, [10, 10, 5.6], [[12, [9, 10.5, 5.2]], [27, [11.9, 9.2, 6.2]], [51, [11.9, 9.2, 6.2]], [68, [10, 10, 5.6]]]),
      pose(line, [14, 14, 19.8, 19.8], [[12, [12.8, 14, 18, 19.5]], [27, [16.2, 13.5, 21, 18.3]], [51, [16.2, 13.5, 21, 18.3]], [68, [14, 14, 19.8, 19.8]]], { stroke: filled ? 2.6 : 2 }),
      pose(line, [11.9, 6, 11.9, 6], [[25, [11.9, 6, 11.9, 6]], [34, [8.5, 7, 15.3, 7]], [47, [8.5, 11.4, 15.3, 11.4]], [53, [11.9, 12.8, 11.9, 12.8]]], accent([[25, 0], [34, 1], [47, 1], [55, 0]], 1.2)),
    ];
  }

  function cloud() {
    const mass = ([y, crown]) => `M6.5 ${y}C2 ${y} 2 ${y - 7} 7 ${y - 7}C8 ${crown} 16 ${crown} 17 ${y - 6}C22 ${y - 6} 22 ${y} 18.2 ${y}Z`;
    const drop = (x, start) => pose(line, [x, 15.3, x, 15.3], [
      [start, [x, 15.3, x, 15.3]], [start + 9, [x - .7, 16.2, x + .6, 18.9]], [start + 19, [x - 1.4, 20.6, x - .9, 22.1]],
    ], accent(blink(start, start + 9, start + 19)));
    return [
      pose(mass, [16, 3.9], [[12, [16.6, 3.4]], [23, [14.1, 2.3]], [50, [14.6, 3.8]], [69, [16, 3.9]]]),
      drop(7, 17), drop(12, 23), drop(17, 31), drop(9.5, 39), drop(15, 45),
    ];
  }

  function check(filled) {
    const lineCheck = ([x, y, join]) => `M5 12L9.5 ${join}L${x} ${y}`;
    const solidCheck = ([x, y, join]) => `M4.3 12.7L5.7 11.3L9.5 ${join - 1.4}L${x - .7} ${y - .7}L${x + .7} ${y + .7}L9.5 ${join + 1.4}Z`;
    return [
      pose(filled ? solidCheck : lineCheck, [19, 7, 16.5],
        [[9, [10, 15.7, 16.3]], [15, [9.6, 16.5, 16.5]], [31, [20.2, 6.3, 17.1]], [42, [18.6, 7.3, 16.3]], [54, [19, 7, 16.5]]]),
      pose(line, [20, 9, 20, 9], [[23, [20, 9, 20, 9]], [32, [20.2, 10, 22.1, 9.6]]], accent(blink(23, 32, 43), 1.2)),
      pose(line, [17, 5, 17, 5], [[21, [17, 5, 17, 5]], [29, [16.9, 4.8, 17.4, 2.7]]], accent(blink(21, 29, 40), 1.2)),
    ];
  }

  return { bell, heart, lock, send, sparkles, coin, bookmark, message, pen, search, cloud, check };
})();

if (typeof module === 'object' && module.exports) module.exports = iconMotion;

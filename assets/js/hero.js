/* Home page hero: the ">_" typer and the pixel-art chef.
   Everything here is drawn in code; there are no image files. */
(function () {
  'use strict';

  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. Typer: types a phrase, pauses, deletes it, types the next one.
     ------------------------------------------------------------------ */
  var typed = document.querySelector('.hi__typed');
  if (typed) {
    var phrases = (typed.getAttribute('data-phrases') || '').split('|').filter(Boolean);
    if (still || phrases.length < 2) {
      typed.textContent = phrases[0] || typed.textContent;
    } else {
      var p = 0, i = phrases[0].length, deleting = true;
      typed.textContent = phrases[0];
      var tick = function () {
        var word = phrases[p];
        if (deleting) {
          i--;
          typed.textContent = word.slice(0, i);
          if (i <= 0) { deleting = false; p = (p + 1) % phrases.length; return setTimeout(tick, 350); }
          return setTimeout(tick, 45);
        }
        i++;
        typed.textContent = word.slice(0, i);
        if (i >= word.length) { deleting = true; return setTimeout(tick, 1900); }
        return setTimeout(tick, 85 + Math.random() * 60);
      };
      setTimeout(tick, 1900);
    }
  }

  /* ------------------------------------------------------------------
     2. Pixel chef. The scene is 72 x 44 big pixels, scaled up with CSS.
     ------------------------------------------------------------------ */
  var canvas = document.getElementById('chef');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;

  var PAL = {
    K: '#2b1d16',                  // outline
    W: '#ffffff', w: '#e4dcd2',    // chef white, shade
    H: '#4a2a1a', h: '#7b4a2c',    // hair, highlight
    S: '#ffd3b0', s: '#f2ad88',    // skin, shade
    E: '#2b1d16', O: '#ffffff',    // eyes, eye sparkle
    P: '#ff8e8e',                  // rosy cheeks
    R: '#e5483a',                  // neckerchief
    D: '#c9bdb0',                  // buttons
    B: '#3f6fd8', b: '#2f56ad',    // trousers
    N: '#8a4b2a'                   // shoes
  };

  /* She is 24 wide; (OX, OY) is her top-left corner. */
  var OX = 24, OY = 8;
  var GIRL = [
    '.......KKKKKKKKKK.......',
    '.....KKWWWWWWWWWWKK.....',
    '....KWWWWWWWWWWWWWWK....',
    '...KWWWWWWWWWWWWWWWWK...',
    '...KWWWWWWWWWWWWWwWWK...',
    '...KWWWWWWWWWWWWWwWWK...',
    '....KWWWWWWWWWWWWwWK....',
    '.....KwwwwwwwwwwwwK.....',
    '....KHHHHHHHHHHHHHHK....',
    '...KHHHHHHHHHHHHHHHHK...',
    '..KHHHhHHHHHHHHHHHHHHK..',
    '..KHHSSSSHHHHHHSSSSHHK..',
    '..KHSSSSSSSSSSSSSSSSHK..',
    '..KHSSEESSSSSSSSEESSHK..',
    '..KHSSOESSSSSSSSOESSHK..',
    '..KHSSEESSSSSSSSEESSHK..',
    '..KHSPPSSSSSSSSSSPPSHK..',
    '...KHSSSSSSSSSSSSSSHK...',
    '....KKsSSSSSSSSSSsKK....',
    '......KKKKKKKKKKKK......',
    '......KWWRRRRRRWWK......',
    '.....KWWWWRRRRWWWWK.....',
    '....KWWWWWWRRWWWWWWK....',
    '....KWWWWWDWWDWWWWWK....',
    '....KwWWWWWWWWWWWWwK....',
    '....KBBBBBBBBBBBBBBK....',
    '...KBBBBBBBbBBBBBBBBK...',
    '..KNNNBBBBBbBBBBBBNNNK..',
    '..KNNNKKKKKKKKKKKKNNNK..',
    '...KKK............KKK...'
  ];

  var COOKIE = [
    ['.KKK.', 'KcdcK', 'KccdK', '.KKK.'],   // whole
    ['.KK..', 'Kcd..', 'KccK.', '.KKK.'],   // one bite
    ['.....', '.....', 'Kc...', '.K...']    // nearly gone
  ];
  var COOKIE_PAL = { K: '#5a3520', c: '#e0a05a', d: '#5a3520' };
  var HEART = ['.KK.KK.', 'KRRKRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'];

  function px(x, y, c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); }
  function rect(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
  function sprite(rows, ox, oy, pal) {
    for (var y = 0; y < rows.length; y++) {
      for (var x = 0; x < rows[y].length; x++) {
        var ch = rows[y][x];
        if (ch !== '.' && pal[ch]) px(ox + x, oy + y, pal[ch]);
      }
    }
  }

  /* A chunky sleeve from shoulder to hand, with a round hand at the end. */
  function arm(s, h) {
    var steps = Math.max(Math.abs(h[0] - s[0]), Math.abs(h[1] - s[1])) * 2 || 1, t, x, y;
    for (t = 0; t <= steps; t++) {
      x = Math.round(s[0] + (h[0] - s[0]) * t / steps); y = Math.round(s[1] + (h[1] - s[1]) * t / steps);
      rect(x - 2, y - 2, 5, 5, PAL.K);
    }
    for (t = 0; t <= steps; t++) {
      x = Math.round(s[0] + (h[0] - s[0]) * t / steps); y = Math.round(s[1] + (h[1] - s[1]) * t / steps);
      rect(x - 1, y - 1, 3, 3, PAL.W);
    }
    rect(h[0] - 2, h[1] - 2, 5, 5, PAL.K);
    rect(h[0] - 1, h[1] - 1, 3, 3, PAL.S);
    px(h[0] - 1, h[1] - 1, '#ffe6d2');
  }

  /* Key positions in the scene */
  var SH_L = [OX + 5, OY + 22], SH_R = [OX + 18, OY + 22];
  var REST_L = [OX + 3, OY + 26], REST_R = [OX + 20, OY + 26];
  var MOUTH = [OX + 9, OY + 19];
  var KEYS = [53, 36];
  var TRAY = [4, 11, 18];               // x of each cookie on the tray
  var FLOOR = 40;

  var world = { tray: [true, true, true], crumbs: [], hearts: [], screen: 0, frame: 0, blink: 0 };

  function path(a, b, n) {
    var out = [];
    for (var i = 1; i <= n; i++) out.push([Math.round(a[0] + (b[0] - a[0]) * i / n), Math.round(a[1] + (b[1] - a[1]) * i / n)]);
    return out;
  }

  /* A plan is a list of frames: { l, r, held, face, take, bite, heart, type, refill } */
  function eatPlan() {
    var spot = world.tray.lastIndexOf(true);
    var grab = [TRAY[spot] + 2, 34];
    var munch = [MOUTH[0] - 1, MOUTH[1] + 2];
    var f = [];
    path(REST_L, grab, 5).forEach(function (h) { f.push({ l: h, held: -1, face: 'look' }); });
    f.push({ l: grab, held: 0, take: spot, face: 'look' });
    path(grab, MOUTH, 6).forEach(function (h) { f.push({ l: h, held: 0 }); });
    for (var b = 0; b < 3; b++) {
      var after = b + 1 < 3 ? b + 1 : -1;
      f.push({ l: MOUTH, held: b, face: 'open' });
      f.push({ l: MOUTH, held: b, face: 'open' });
      f.push({ l: munch, held: after, face: 'chew', bite: true });
      for (var c = 0; c < 5; c++) f.push({ l: munch, held: after, face: c % 2 ? 'chew' : 'chew2' });
    }
    f.push({ l: munch, held: -1, face: 'happy', heart: 'eat' });
    for (var hh = 0; hh < 6; hh++) f.push({ l: munch, held: -1, face: 'happy' });
    path(munch, REST_L, 5).forEach(function (h) { f.push({ l: h, held: -1 }); });
    for (var r = 0; r < 6; r++) f.push({ l: REST_L, held: -1 });
    return f;
  }

  function typePlan() {
    var f = [], start = [KEYS[0] - 2, KEYS[1] - 2];
    path(REST_R, start, 5).forEach(function (h) { f.push({ r: h, face: 'side' }); });
    for (var i = 0; i < 28; i++) f.push({ r: [KEYS[0] + (i % 4 < 2 ? 0 : -3), KEYS[1] - (i % 2)], face: 'side', type: true });
    f.push({ r: start, face: 'happy', heart: 'type' });
    for (var k = 0; k < 5; k++) f.push({ r: start, face: 'happy' });
    path(start, REST_R, 5).forEach(function (h) { f.push({ r: h }); });
    for (var r = 0; r < 6; r++) f.push({ r: REST_R });
    return f;
  }

  function refillPlan() {
    var f = [];
    for (var i = 0; i < 12; i++) f.push({ refill: i, face: i > 6 ? 'happy' : 'look' });
    return f;
  }

  var plan = eatPlan(), step = 0, lastType = false;
  function nextPlan() {
    if (!world.tray.some(Boolean)) return refillPlan();
    lastType = !lastType && Math.random() < 0.5;
    return lastType ? typePlan() : eatPlan();
  }

  /* ----- scenery ----- */
  function shadow(x, w) {
    ctx.fillStyle = 'rgba(43, 29, 22, .14)';
    ctx.fillRect(x + 1, FLOOR, w - 2, 1);
    ctx.fillRect(x + 3, FLOOR + 1, w - 6, 1);
  }

  function drawTray() {
    shadow(0, 27);
    rect(0, 36, 2, 2, PAL.K); rect(25, 36, 2, 2, PAL.K);
    rect(1, 37, 25, 1, PAL.K);
    rect(1, 38, 25, 1, '#d6dbe1');
    rect(0, 38, 1, 1, PAL.K); rect(26, 38, 1, 1, PAL.K);
    rect(1, 39, 25, 1, PAL.K);
    for (var i = 0; i < 3; i++) if (world.tray[i]) sprite(COOKIE[0], TRAY[i], 33, COOKIE_PAL);
  }

  function drawLaptop(typing) {
    shadow(47, 24);
    // screen faces us, so we can watch her code appear
    rect(50, 22, 18, 13, PAL.K);
    rect(51, 23, 16, 11, '#2d3150');
    var lines = [['#8be39c', 8], ['#ffd166', 5], ['#ff8fab', 10], ['#8be39c', 6], ['#9ecbff', 9]];
    var shown = Math.min(world.screen, 38), y = 24, used = 0;
    for (var i = 0; i < lines.length && used < shown; i++) {
      var len = Math.min(lines[i][1], shown - used);
      rect(53 + (i === 2 || i === 3 ? 2 : 0), y, len, 1, lines[i][0]);
      used += lines[i][1]; y += 2;
    }
    if (world.frame % 6 < 3) rect(53, Math.min(y, 32), 2, 1, '#ffffff');
    // keyboard base
    rect(48, 35, 22, 1, PAL.K);
    rect(48, 36, 22, 2, '#b8bec7');
    rect(49, 36, 20, 1, '#d7dce2');
    rect(47, 36, 1, 2, PAL.K); rect(70, 36, 1, 2, PAL.K);
    rect(48, 38, 22, 1, PAL.K);
    for (var k = 0; k < 6; k++) rect(50 + k * 3, 36, 2, 1, typing && k === world.frame % 6 ? '#ffffff' : '#9aa1ab');
  }

  function drawHair() {
    rect(OX + 1, OY + 11, 4, 17, PAL.K); rect(OX + 19, OY + 11, 4, 17, PAL.K);
    rect(OX + 2, OY + 11, 2, 16, PAL.H); rect(OX + 20, OY + 11, 2, 16, PAL.H);
    rect(OX + 2, OY + 14, 1, 8, PAL.h);
  }

  function smile(x, y) { px(x + 10, y + 16, PAL.K); px(x + 11, y + 17, PAL.K); px(x + 12, y + 17, PAL.K); px(x + 13, y + 16, PAL.K); }

  function drawFace(face) {
    var x = OX, y = OY;
    var shut = face === 'chew' || face === 'chew2' || face === 'happy';
    if (shut || world.blink > 0) {
      rect(x + 6, y + 13, 2, 3, PAL.S); rect(x + 16, y + 13, 2, 3, PAL.S);
      if (!shut) {
        rect(x + 6, y + 14, 2, 1, PAL.E); rect(x + 16, y + 14, 2, 1, PAL.E);
      } else {
        // happy ^ ^ eyes
        px(x + 5, y + 15, PAL.E); px(x + 6, y + 14, PAL.E); px(x + 7, y + 14, PAL.E); px(x + 8, y + 15, PAL.E);
        px(x + 15, y + 15, PAL.E); px(x + 16, y + 14, PAL.E); px(x + 17, y + 14, PAL.E); px(x + 18, y + 15, PAL.E);
      }
    } else if (face === 'side' || face === 'look') {
      // glance towards the laptop (right) or the tray (left)
      var d = face === 'side' ? 1 : -1;
      rect(x + 6, y + 13, 2, 3, PAL.S); rect(x + 16, y + 13, 2, 3, PAL.S);
      rect(x + 6 + d, y + 13, 2, 3, PAL.E); rect(x + 16 + d, y + 13, 2, 3, PAL.E);
      px(x + 6 + d, y + 14, PAL.O); px(x + 16 + d, y + 14, PAL.O);
    }

    if (face === 'open') {
      rect(x + 10, y + 16, 4, 2, PAL.K);
      rect(x + 11, y + 16, 2, 1, '#9b2f25');
    } else if (face === 'chew' || face === 'chew2') {
      // puffed cheeks while munching
      rect(x + 4, y + 16, 3, 2, PAL.P); rect(x + 17, y + 16, 3, 2, PAL.P);
      if (face === 'chew') rect(x + 10, y + 16, 4, 1, PAL.K); else smile(x, y);
    } else {
      smile(x, y);
      if (face === 'happy') rect(x + 11, y + 16, 2, 1, '#9b2f25');
    }
  }

  function render(fr) {
    ctx.clearRect(0, 0, W, H);
    shadow(OX + 1, 22);
    drawTray();
    drawLaptop(fr.type);
    drawHair();
    sprite(GIRL, OX, OY, PAL);
    drawFace(fr.face);

    var l = fr.l || REST_L, r = fr.r || REST_R;
    arm(SH_R, r);
    arm(SH_L, l);
    if (fr.held >= 0) sprite(COOKIE[fr.held], l[0] + 1, l[1] - 4, COOKIE_PAL);

    world.crumbs.forEach(function (c) { px(c.x, c.y, '#c9843f'); });
    world.hearts.forEach(function (h) {
      sprite(HEART, h.x, Math.round(h.y), { K: PAL.K, R: h.age % 4 < 2 ? '#ff5c7a' : '#ff7f95' });
    });

    if (fr.refill !== undefined) {
      var sp = fr.refill % 2 ? '#ffd166' : '#ffffff';
      TRAY.forEach(function (tx, i) {
        var yy = 29 - ((fr.refill + i) % 3);
        px(tx + 2, yy - 1, sp); px(tx + 1, yy, sp); px(tx + 3, yy, sp); px(tx + 2, yy + 1, sp);
      });
    }
  }

  function advance() {
    var fr = plan[step];
    if (fr.take !== undefined) world.tray[fr.take] = false;
    if (fr.bite) world.crumbs.push({ x: MOUTH[0] + 1, y: MOUTH[1] + 3 }, { x: MOUTH[0] + 4, y: MOUTH[1] + 4 });
    if (fr.heart) world.hearts.push({ x: fr.heart === 'type' ? 54 : OX + 18, y: fr.heart === 'type' ? 14 : OY + 4, age: 0 });
    if (fr.type) world.screen++;
    if (world.screen > 44) world.screen = 0;
    if (fr.refill === 11) world.tray = [true, true, true];

    world.crumbs = world.crumbs.filter(function (c) { c.y += 1; return c.y < FLOOR; });
    world.hearts = world.hearts.filter(function (h) { h.y -= 0.6; h.age++; return h.age < 14; });
    if (world.blink > 0) world.blink--; else if (Math.random() < 0.03) world.blink = 2;

    render(fr);
    world.frame++;
    step++;
    if (step >= plan.length) { plan = nextPlan(); step = 0; }
  }

  if (still) { world.screen = 38; render({ face: 'smile' }); return; }

  var timer = null;
  function start() { if (!timer) timer = setInterval(advance, 120); }
  function stop() { clearInterval(timer); timer = null; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  advance();
  start();
})();

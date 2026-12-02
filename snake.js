'use strict';
/* Snake, drawn on a canvas that covers the terminal body. */

const Snake = (() => {
  const CELL = 16;
  const BEST_KEY = 'bryan-cv-snake-best';

  function loadBest() { try { return parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { return 0; } }
  function saveBest(v) { try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) { /* ignore */ } }

  /* opts: { host, S (strings), onExit(score, best) } */
  function start(opts) {
    const { host, S } = opts;
    const css = getComputedStyle(document.documentElement);
    const color = (n, d) => (css.getPropertyValue(n).trim() || d);
    const C = {
      bg: color('--bg', '#0c1014'), grid: color('--grid', '#141a20'), fg: color('--fg', '#d6dde4'),
      head: color('--accent', '#5af78e'), body: color('--accent-dim', '#2fbf63'),
      food: color('--red', '#ff5c57'), dim: color('--muted', '#6b7785'),
    };

    const wrap = document.createElement('div');
    wrap.className = 'snake';
    wrap.tabIndex = 0;
    const bar = document.createElement('div');
    bar.className = 'snake-bar';
    const stage = document.createElement('div');
    stage.className = 'snake-stage';
    const canvas = document.createElement('canvas');
    stage.appendChild(canvas);
    wrap.append(bar, stage);
    host.appendChild(wrap);
    wrap.focus({ preventScroll: true });
    const ctx = canvas.getContext('2d');

    let cols = 0, rows = 0, snake = [], dir, queue = [], food = null;
    let score = 0, best = loadBest(), state = 'play', timer = null, speed = 120, lastScore = 0;

    function size() {
      const w = stage.clientWidth, h = stage.clientHeight;
      cols = Math.floor(w / CELL);
      rows = Math.floor(h / CELL);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = cols * CELL * dpr;
      canvas.height = rows * CELL * dpr;
      canvas.style.width = cols * CELL + 'px';
      canvas.style.height = rows * CELL + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function updateBar() {
      bar.innerHTML = '<span><b>SNAKE</b>  ' + S.snakeScore + ': <b>' + score + '</b>  ' + S.snakeBest + ': <b>' + Math.max(best, score) + '</b></span><span class="snake-help">' + S.snakeBar + '</span>';
    }

    function placeFood() {
      const free = [];
      const taken = new Set(snake.map((p) => p.x + ',' + p.y));
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (!taken.has(x + ',' + y)) free.push({ x, y });
      food = free.length ? free[Math.floor(Math.random() * free.length)] : null;
    }

    function reset() {
      const cx = Math.floor(cols / 2), cy = Math.floor(rows / 2);
      snake = [{ x: cx, y: cy }, { x: cx - 1, y: cy }, { x: cx - 2, y: cy }];
      dir = { x: 1, y: 0 };
      queue = [];
      score = 0;
      speed = 120;
      state = 'ready';
      placeFood();
      updateBar();
      draw();
      overlay('SNAKE', '', S.snakeReady);
    }

    function schedule() {
      clearTimeout(timer);
      if (state === 'play') timer = setTimeout(tick, speed);
    }

    function tick() {
      if (queue.length) dir = queue.shift();
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      const eating = food && head.x === food.x && head.y === food.y;
      const bodyToCheck = eating ? snake : snake.slice(0, -1);
      if (head.x < 0 || head.y < 0 || head.x >= cols || head.y >= rows ||
          bodyToCheck.some((p) => p.x === head.x && p.y === head.y)) {
        return gameOver(false);
      }
      snake.unshift(head);
      if (eating) {
        score++;
        speed = Math.max(55, speed - 3);
        placeFood();
        updateBar();
        if (!food) return gameOver(true);
      } else {
        snake.pop();
      }
      draw();
      schedule();
    }

    function gameOver(won) {
      state = 'over';
      lastScore = score;
      if (score > best) { best = score; saveBest(best); }
      updateBar();
      draw();
      overlay(won ? S.snakeWin : S.snakeOver, S.snakeScore + ': ' + score + '   ' + S.snakeBest + ': ' + best, S.snakeRestart);
    }

    function rect(x, y, c, inset) {
      ctx.fillStyle = c;
      ctx.fillRect(x * CELL + inset, y * CELL + inset, CELL - inset * 2, CELL - inset * 2);
    }

    function draw() {
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, cols * CELL, rows * CELL);
      ctx.fillStyle = C.grid;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) ctx.fillRect(x * CELL + CELL / 2 - 1, y * CELL + CELL / 2 - 1, 2, 2);
      ctx.strokeStyle = C.dim;
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, cols * CELL - 1, rows * CELL - 1);
      if (food) rect(food.x, food.y, C.food, 3);
      snake.forEach((p, i) => rect(p.x, p.y, i === 0 ? C.head : C.body, 1));
    }

    function overlay(title, line, hint) {
      const w = cols * CELL, h = rows * CELL;
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const mono = getComputedStyle(document.body).fontFamily;
      ctx.fillStyle = C.head;
      ctx.font = 'bold 22px ' + mono;
      ctx.fillText(title, w / 2, h / 2 - 22);
      ctx.fillStyle = C.fg;
      ctx.font = '14px ' + mono;
      if (line) ctx.fillText(line, w / 2, h / 2 + 4);
      ctx.fillStyle = C.dim;
      if (hint) ctx.fillText(hint, w / 2, h / 2 + 26);
    }

    function turn(x, y) {
      if (state === 'ready') {
        // first key starts the game; pressing "backwards" flips the snake instead of killing it
        if (x === -dir.x && y === -dir.y) snake.reverse();
        dir = { x, y };
        queue = [];
        state = 'play';
        draw();
        schedule();
        return;
      }
      if (state !== 'play') return;
      const last = queue.length ? queue[queue.length - 1] : dir;
      if ((x === -last.x && y === -last.y) || (x === last.x && y === last.y)) return;
      if (queue.length < 3) queue.push({ x, y });
    }

    function togglePause() {
      if (state === 'play') { state = 'pause'; clearTimeout(timer); draw(); overlay(S.snakePaused, '', 'P'); }
      else if (state === 'pause') { state = 'play'; draw(); schedule(); }
    }

    function quit() {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('resize', onResize);
      wrap.remove();
      opts.onExit(state === 'over' ? lastScore : score, Math.max(best, score));
    }

    function onKey(e) {
      const k = e.key.toLowerCase();
      const dirs = {
        arrowup: [0, -1], w: [0, -1], k: [0, -1],
        arrowdown: [0, 1], s: [0, 1], j: [0, 1],
        arrowleft: [-1, 0], a: [-1, 0], h: [-1, 0],
        arrowright: [1, 0], d: [1, 0], l: [1, 0],
      };
      if (e.ctrlKey && k === 'c') { e.preventDefault(); quit(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      e.stopPropagation();
      if (dirs[k]) turn(dirs[k][0], dirs[k][1]);
      else if (k === 'p' || k === ' ') togglePause();
      else if (k === 'q' || k === 'escape') quit();
      else if (k === 'r' && state === 'over') reset();
    }

    let touch = null;
    stage.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      touch = { x: t.clientX, y: t.clientY };
    }, { passive: true });
    stage.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
    stage.addEventListener('touchend', (e) => {
      if (!touch) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touch.x, dy = t.clientY - touch.y;
      touch = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) {
        if (state === 'over') reset(); else togglePause();
        return;
      }
      if (Math.abs(dx) > Math.abs(dy)) turn(dx > 0 ? 1 : -1, 0); else turn(0, dy > 0 ? 1 : -1);
    });

    function onResize() {
      size();
      if (food && (food.x >= cols || food.y >= rows)) placeFood();
      draw();
      if (state === 'pause') overlay(S.snakePaused, '', 'P');
      if (state === 'ready') overlay('SNAKE', '', S.snakeReady);
      if (state === 'over') overlay(S.snakeOver, S.snakeScore + ': ' + lastScore + '   ' + S.snakeBest + ': ' + best, S.snakeRestart);
    }

    size();
    if (cols < 10 || rows < 8) {
      wrap.remove();
      return false;
    }
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', onResize);
    reset();
    return true;
  }

  return { start };
})();

'use strict';

(() => {
  const LANG_KEY = 'bryan-cv-lang';
  const out = document.getElementById('output');
  const body = document.getElementById('term-body');
  const input = document.getElementById('cmd');
  const promptEl = document.getElementById('prompt');
  const inputLine = document.getElementById('input-line');
  const area = document.getElementById('term-area');
  const ghost = document.getElementById('ghost');
  const ghostTyped = ghost.querySelector('.ghost-typed');
  const ghostRest = ghost.querySelector('.ghost-rest');

  /* ---------- language ---------- */
  let lang = (() => {
    try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'fr') return v; } catch (e) { /* ignore */ }
    return (navigator.language || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  })();
  const S = () => STR[lang];
  const L = (o) => (o && typeof o === 'object' && !Array.isArray(o) && ('en' in o || 'fr' in o)) ? o[lang] : o;

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = SITE.name + ' — ' + (lang === 'fr' ? 'CV' : 'Résumé');
    input.setAttribute('aria-label', lang === 'fr' ? 'Entrée de commande' : 'Command input');
  }

  /* ---------- output helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const cmdLink = (c, label) => '<span class="cmd" role="button" tabindex="0" data-cmd="' + esc(c) + '">' + esc(label || c) + '</span>';
  /* escape a UI string, turn {{x}} into clickable commands and {k} into values */
  function fmt(s, vars) {
    let h = esc(s);
    if (vars) for (const k in vars) h = h.split('{' + k + '}').join(esc(vars[k]));
    return h.replace(/\{\{(.+?)\}\}/g, (_, c) => {
      const raw = c.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      return raw.includes('<') ? '<span class="cmd-ish">' + c + '</span>' : cmdLink(raw);
    });
  }
  const link = (href, label) => '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(label || href) + '</a>';

  function print(html, cls) {
    const div = document.createElement('div');
    div.className = 'line' + (cls ? ' ' + cls : '');
    div.innerHTML = html;
    out.appendChild(div);
    return div;
  }
  const blank = () => print('&nbsp;');
  const scroll = () => { body.scrollTop = body.scrollHeight; };

  function dateStr(d) {
    if (!d) return S().present;
    return MONTHS[lang][d[1] - 1] + ' ' + d[0];
  }

  function table(headers, rows) {
    let h = '<div class="table-wrap"><table><thead><tr>' + headers.map((x) => '<th>' + esc(x) + '</th>').join('') + '</tr></thead><tbody>';
    for (const r of rows) h += '<tr>' + r.map((x, i) => '<td data-label="' + esc(headers[i]) + '">' + esc(x) + '</td>').join('') + '</tr>';
    return h + '</tbody></table></div>';
  }

  const heading = (t) => print('<span class="h">## ' + esc(t) + '</span>');
  const bullets = (list) => '<ul class="bullets">' + list.map((b) => '<li>' + esc(b) + '</li>').join('') + '</ul>';

  /* ---------- commands ---------- */
  const COMMANDS = {
    help() {
      const s = S();
      heading(s.helpTitle);
      const names = Object.keys(s.cmd);
      let h = '<div class="help-grid">';
      for (const n of names) h += '<div>' + cmdLink(n) + '</div><div class="muted">' + esc(s.cmd[n]) + '</div>';
      print(h + '</div>');
      blank();
      print(fmt(s.helpUsage));
      print('<span class="muted">' + esc(s.helpKeys) + '</span>');
    },

    man(args) {
      const s = S();
      if (!args.length) return print(fmt(s.manWhat));
      const name = args[0].toLowerCase();
      const page = s.man[name];
      if (!page) return print(fmt(s.manNone, { c: args[0] }), 'err');
      const sec = s.manSections;
      const up = name.toUpperCase() + '(1)';
      let h = '<div class="man"><div class="man-head"><span>' + up + '</span><span class="muted">' + esc(s.manHeader) + '</span><span>' + up + '</span></div>';
      h += '<div class="man-sec">' + sec.name + '</div><div class="man-body">' + esc(page.name) + '</div>';
      h += '<div class="man-sec">' + sec.synopsis + '</div><div class="man-body"><b>' + esc(page.synopsis) + '</b></div>';
      h += '<div class="man-sec">' + sec.description + '</div><div class="man-body">' + page.description.map((p) => '<p>' + esc(p) + '</p>').join('') + '</div>';
      if (page.options) {
        h += '<div class="man-sec">' + sec.options + '</div><div class="man-body">';
        for (const [f, d] of page.options) h += '<div class="man-opt"><b>' + esc(f) + '</b></div><div class="man-optd">' + esc(d) + '</div>';
        h += '</div>';
      }
      if (page.examples) {
        h += '<div class="man-sec">' + sec.examples + '</div><div class="man-body">' + page.examples.map((e) => '<div>' + cmdLink(e) + '</div>').join('') + '</div>';
      }
      print(h + '</div>');
    },

    cv(args) {
      const s = S();
      /* sections[name] = 'basic' | 'full'. A grouped f (-ef) expands only the
         sections in its own group; a standalone -f/--full expands every section. */
      const sections = {};
      let globalFull = false;
      const long = { '--education': 'edu', '--edu': 'edu', '--certificate': 'cert', '--cert': 'cert', '--work': 'work' };
      const short = { e: 'edu', c: 'cert', w: 'work' };
      const bad = (o) => { print(fmt(s.cvInvalid, { o }), 'err'); print(fmt(s.cvTry)); };
      const add = (sec, full) => { sections[sec] = (sections[sec] === 'full' || full) ? 'full' : 'basic'; };
      for (const a of args) {
        const arg = a.toLowerCase();
        if (arg === '--full' || arg === '-f') { globalFull = true; continue; }
        if (long[arg]) { add(long[arg], false); continue; }
        if (/^-[a-z]+$/.test(arg)) {
          const letters = arg.slice(1);
          for (const ch of letters) if (ch !== 'f' && !short[ch]) return bad(ch);
          const full = letters.includes('f');
          if (/^f+$/.test(letters)) { globalFull = true; continue; }
          for (const ch of letters) if (short[ch]) add(short[ch], full);
          continue;
        }
        return bad(a.replace(/^-+/, ''));
      }
      const any = Object.keys(sections).length > 0;
      if (!any && !globalFull) {
        print(esc(s.cvMissing), 'err');
        print(esc(s.cvUsage));
        print(fmt(s.cvTry));
        return;
      }
      const all = !any; // cv -f
      if (all) sections.work = sections.edu = sections.cert = 'full';
      if (globalFull) for (const k in sections) sections[k] = 'full';
      const isFull = (k) => sections[k] === 'full';

      if (all) {
        print('<span class="name">' + esc(SITE.name) + '</span>');
        print('<span class="accent">' + esc(L(CV.title)) + '</span>');
        print('<span class="muted">' + esc(L(CV.location)) + '</span>');
        blank();
        print('<p class="para">' + esc(L(CV.profile)) + '</p>');
        blank();
      }
      let first = true;
      const gap = () => { if (!first) blank(); first = false; };

      if (sections.work) { gap(); isFull('work') ? workFull() : workBrief(); }
      if (sections.edu) { gap(); isFull('edu') ? eduFull() : eduBrief(); }
      if (sections.cert) { gap(); isFull('cert') ? certFull() : certBrief(); }
      if (Object.values(sections).every((v) => v === 'basic')) { blank(); print('<span class="muted">' + fmt(s.fullTip) + '</span>'); }
    },

    whoami() {
      print('<span class="name">' + esc(SITE.name) + '</span>');
      print('<span class="accent">' + esc(L(CV.title)) + '</span>');
      print('<span class="muted">' + esc(L(CV.location)) + '</span>');
      blank();
      print('<p class="para">' + esc(L(CV.profile)) + '</p>');
    },

    skills() {
      const s = S();
      heading(s.skillsTitle);
      for (const g of CV.skills) print('<div class="kv"><span class="key">' + esc(L(g.name)) + '</span><span>' + esc(L(g.items)) + '</span></div>');
      blank();
      heading(s.langTitle);
      print(bullets(CV.languages[lang]));
    },

    contact() {
      const s = S();
      heading(s.contactTitle);
      const rows = [
        [s.contactEmail, link('mailto:' + SITE.email, SITE.email)],
        ['LinkedIn', link(SITE.linkedin, SITE.linkedin.replace(/^https?:\/\/(www\.)?/, ''))],
        ['GitHub', link(SITE.github, SITE.github.replace(/^https?:\/\//, ''))],
        [s.contactLocation, esc(L(CV.location))],
      ];
      for (const [k, v] of rows) print('<div class="kv"><span class="key">' + esc(k) + '</span><span>' + v + '</span></div>');
    },

    github() {
      const s = S();
      print(esc(s.githubOpening));
      print(esc(s.githubBlocked) + ' ' + link(SITE.github));
      window.open(SITE.github, '_blank', 'noopener');
    },

    snake() {
      const s = S();
      print('<span class="muted">' + esc(s.snakeStart) + '</span>');
      busy = true;
      inputLine.hidden = true;
      body.classList.add('playing');
      const started = Snake.start({
        host: area,
        S: s,
        onExit(score, best) {
          body.classList.remove('playing');
          print(fmt(s.snakeResult, { s: score, b: best }));
          ready();
        },
      });
      if (!started) {
        body.classList.remove('playing');
        print(esc(s.snakeSmall), 'err');
        ready();
      }
    },

    async neofetch() {
      busy = true;
      inputLine.hidden = true;
      try { await neofetch(); } finally { ready(); }
    },

    history() {
      if (!history.length) return print('<span class="muted">' + esc(S().historyEmpty) + '</span>');
      const w = String(history.length).length;
      history.forEach((h, i) => print('<span class="muted">' + String(i + 1).padStart(w + 2, ' ') + '</span>  ' + cmdLink(h)));
    },

    clear() { out.innerHTML = ''; },

    en() { setLang('en'); },
    fr() { setLang('fr'); },
  };

  /* hidden extras, not listed in help */
  const HIDDEN = {
    sudo() { print(fmt(S().sudo, { u: SITE.user }), 'err'); },
    ls() { print(['cv', 'snake', 'github'].map((c) => cmdLink(c)).join('   ')); },
  };

  function setLang(l) {
    if (lang === l) { print(esc(STR[l].langAlready), 'warn'); return; }
    lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* ignore */ }
    applyLang();
    print(esc(S().langChanged), 'ok');
    print(fmt(S().hint));
  }

  /* ---------- CV sections ---------- */
  function workBrief() {
    const s = S();
    heading(s.secWork);
    print(table([s.colCompany, s.colPosition, s.colStart, s.colEnd],
      CV.work.map((w) => [w.company, L(w.position), dateStr(w.start), dateStr(w.end)])));
  }
  function workFull() {
    const s = S();
    heading(s.secWork);
    CV.work.forEach((w, i) => {
      if (i) blank();
      print('<span class="title">' + esc(L(w.position)) + '</span>');
      print('<span class="accent">' + esc(w.company) + '</span> <span class="muted">· ' + esc(w.place) + ' · ' + esc(dateStr(w.start)) + ' – ' + esc(dateStr(w.end)) + '</span>');
      print(bullets(L(w.bullets)));
    });
  }
  function eduBrief() {
    const s = S();
    heading(s.secEdu);
    print(table([s.colSchool, s.colProgram, s.colStart, s.colEnd],
      CV.education.map((e) => [e.school, L(e.program), dateStr(e.start), dateStr(e.end)])));
  }
  function eduFull() {
    const s = S();
    heading(s.secEdu);
    CV.education.forEach((e, i) => {
      if (i) blank();
      print('<span class="title">' + esc(L(e.program)) + '</span>');
      print('<span class="accent">' + esc(e.school) + '</span> <span class="muted">· ' + esc(dateStr(e.start)) + ' – ' + esc(dateStr(e.end)) + '</span>');
      print(bullets(L(e.details)));
    });
    blank();
    heading(s.secCourses);
    for (const g of COURSES.groups) {
      print('<span class="sub">' + esc(L(g.name)) + '</span>');
      let h = '<div class="courses">';
      for (const c of g.courses) {
        h += '<div class="course"><span class="code">' + esc(c.code) + '</span><div><div class="ctitle">' + esc(L(c.title)) + '</div><div class="muted">' + esc(L(c.summary)) + '</div></div></div>';
      }
      print(h + '</div>');
    }
    blank();
    print('<span class="sub">' + esc(S().secInProgress) + ' — ' + esc(L(COURSES.inProgress.term)) + '</span>');
    let h = '<div class="courses">';
    for (const c of COURSES.inProgress.courses) h += '<div class="course"><span class="code">' + esc(c.code) + '</span><div class="ctitle">' + esc(L(c.title)) + '</div></div>';
    print(h + '</div>');
  }
  function certBrief() {
    const s = S();
    heading(s.secCert);
    print(table([s.colCert, s.colIssuer, s.colDate], CV.certifications.map((c) => [L(c.name), c.issuer, dateStr(c.date)])));
  }
  function certFull() {
    const s = S();
    heading(s.secCert);
    CV.certifications.forEach((c, i) => {
      if (i) blank();
      print('<span class="title">' + esc(L(c.name)) + '</span>');
      print('<span class="accent">' + esc(c.issuer) + '</span> <span class="muted">· ' + esc(dateStr(c.date)) + '</span>');
      print(bullets(L(c.details)));
    });
    blank();
    heading(s.secTraining);
    for (const t of CV.training) {
      print('<span class="title">' + esc(t.name) + '</span>');
      print('<span class="muted">' + esc(L(t.what)) + '</span>');
      print(bullets(L(t.bullets)));
    }
  }

  /* ---------- neofetch ---------- */
  async function neofetch() {
    const rows = await Neofetch.collect(S(), lang);
    const title = SITE.user + '@' + SITE.host;
    let info = '<div class="nf-title"><span class="accent">' + esc(SITE.user) + '</span>@<span class="accent">' + esc(SITE.host) + '</span></div>';
    info += '<div class="muted">' + '-'.repeat(title.length) + '</div>';
    for (const [k, v] of rows) info += '<div class="nf-row"><span class="key">' + esc(k) + '</span>: ' + esc(v) + '</div>';
    info += '<div class="nf-colors">' + ['#1d2229', '#ff5c57', '#5af78e', '#f3f99d', '#57c7ff', '#ff6ac1', '#9aedfe', '#f1f1f0'].map((c) => '<span style="background:' + c + '"></span>').join('') + '</div>';
    print('<div class="neofetch"><pre class="nf-ascii" aria-hidden="true">' + esc(Neofetch.ASCII.join('\n')) + '</pre><div class="nf-info">' + info + '</div></div>');
  }

  /* ---------- input / execution ---------- */
  const history = [];
  let hIndex = 0, draft = '', busy = false;

  function promptHTML() {
    return '<span class="p-user">' + esc(SITE.user) + '@' + esc(SITE.host) + '</span>:<span class="p-path">~</span>$';
  }

  function ready() {
    busy = false;
    inputLine.hidden = false;
    input.value = '';
    updateGhost();
    focusInput();
    scroll();
  }

  function focusInput() {
    if (!busy) input.focus({ preventScroll: true });
  }

  async function run(line, opts) {
    const raw = line.trim();
    print('<span class="echo">' + promptHTML() + ' ' + esc(line) + '</span>');
    if (raw) {
      if (!(opts && opts.noHistory) && history[history.length - 1] !== raw) history.push(raw);
      hIndex = history.length;
      const [name, ...args] = raw.split(/\s+/);
      const key = name.toLowerCase();
      const fn = (Object.prototype.hasOwnProperty.call(COMMANDS, key) && COMMANDS[key]) ||
                 (Object.prototype.hasOwnProperty.call(HIDDEN, key) && HIDDEN[key]);
      if (fn) await fn(args);
      else print(fmt(S().notFound, { c: name }), 'err');
    }
    if (!busy) ready();
    scroll();
  }

  const CV_FLAGS = ['-f', '-e', '-ef', '-w', '-wf', '-c', '-cf', '--full', '--education', '--edu', '--work', '--certificate', '--cert'];

  /* candidates for the token being typed, given the tokens before it */
  function candidatesFor(parts) {
    if (parts.length === 1) return Object.keys(COMMANDS);
    const c = parts[0].toLowerCase();
    if (c === 'man' && parts.length === 2) return Object.keys(COMMANDS);
    if (c === 'cv') return CV_FLAGS;
    return [];
  }

  /* fish-style inline suggestion: history first, then commands/options */
  let suggestion = '';
  function suggest(v) {
    if (!v.trim()) return '';
    const lower = v.toLowerCase();
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i].length > v.length && history[i].toLowerCase().startsWith(lower)) return history[i];
    }
    const parts = v.split(' ');
    const cur = parts[parts.length - 1].toLowerCase();
    if (!cur) return '';
    const m = candidatesFor(parts).find((c) => c.startsWith(cur) && c.length > cur.length);
    return m ? v.slice(0, v.length - cur.length) + m : '';
  }

  function updateGhost() {
    const v = input.value;
    const atEnd = input.selectionStart === v.length;
    suggestion = atEnd ? suggest(v) : '';
    ghostTyped.textContent = v;
    ghostRest.textContent = suggestion ? suggestion.slice(v.length) : '';
  }

  function acceptSuggestion() {
    if (!suggestion) return false;
    input.value = suggestion;
    moveCaretEnd();
    updateGhost();
    return true;
  }

  function complete() {
    if (acceptSuggestion()) return;
    const v = input.value;
    const parts = v.split(/\s+/);
    const cur = parts[parts.length - 1];
    if (!cur && parts.length === 1) return;
    const matches = candidatesFor(parts).filter((c) => c.startsWith(cur.toLowerCase()));
    if (matches.length === 1) {
      parts[parts.length - 1] = matches[0];
      input.value = parts.join(' ') + ' ';
    } else if (matches.length > 1) {
      print('<span class="echo">' + promptHTML() + ' ' + esc(v) + '</span>');
      print(matches.map((m) => esc(m)).join('   '), 'muted');
      scroll();
    }
    updateGhost();
  }

  input.addEventListener('input', updateGhost);
  input.addEventListener('keyup', (e) => { if (e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') updateGhost(); });
  input.addEventListener('click', updateGhost);
  ghostRest.addEventListener('mousedown', (e) => { e.preventDefault(); acceptSuggestion(); input.focus(); });
  ghostRest.addEventListener('touchstart', (e) => { e.preventDefault(); acceptSuggestion(); input.focus(); }, { passive: false });

  input.addEventListener('keydown', (e) => {
    if (busy) { e.preventDefault(); return; }
    if (e.key === 'Enter') {
      e.preventDefault();
      const v = input.value;
      input.value = '';
      updateGhost();
      run(v);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      if (hIndex === history.length) draft = input.value;
      hIndex = Math.max(0, hIndex - 1);
      input.value = history[hIndex];
      moveCaretEnd();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (hIndex >= history.length) return;
      hIndex++;
      input.value = hIndex === history.length ? draft : history[hIndex];
      moveCaretEnd();
    } else if (e.key === 'ArrowRight' && suggestion && input.selectionStart === input.value.length) {
      e.preventDefault();
      acceptSuggestion();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      complete();
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      COMMANDS.clear();
    } else if (e.ctrlKey && e.key.toLowerCase() === 'c' && !window.getSelection().toString()) {
      e.preventDefault();
      print('<span class="echo">' + promptHTML() + ' ' + esc(input.value) + '^C</span>');
      input.value = '';
      updateGhost();
      scroll();
    }
  });

  function moveCaretEnd() {
    requestAnimationFrame(() => { const n = input.value.length; input.setSelectionRange(n, n); updateGhost(); });
  }

  /* clickable commands */
  out.addEventListener('click', (e) => {
    const el = e.target.closest('.cmd');
    if (el && !busy) { run(el.dataset.cmd); return; }
  });
  out.addEventListener('keydown', (e) => {
    const el = e.target.closest('.cmd');
    if (el && (e.key === 'Enter' || e.key === ' ') && !busy) { e.preventDefault(); run(el.dataset.cmd); }
  });
  /* click anywhere in the terminal focuses the input, unless selecting text */
  body.addEventListener('mouseup', () => {
    if (!window.getSelection().toString()) focusInput();
  });

  /* ---------- boot ---------- */
  async function boot() {
    applyLang();
    promptEl.innerHTML = promptHTML();
    busy = true;
    inputLine.hidden = true;
    await neofetch();
    blank();
    print(fmt(S().welcome, { name: SITE.name }));
    print(fmt(S().hint));
    blank();
    ready();
  }
  boot();
})();

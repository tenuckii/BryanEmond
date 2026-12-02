'use strict';
/* Collects what the browser exposes about the visitor's device. Read locally only. */

const Neofetch = (() => {
  const ASCII = [
    '        .-""-.        ',
    '       / .--. \\       ',
    '      / /    \\ \\      ',
    '      | |    | |      ',
    '      | |.-""-.|      ',
    '     ///`.::::.`\\     ',
    '    ||| ::/  \\:: ;    ',
    '    ||; ::\\__/:: ;    ',
    '     \\\\\\ \'::::\' /     ',
    '      `=\':-..-\'`      ',
  ];

  function withTimeout(promise, ms) {
    return Promise.race([promise, new Promise((r) => setTimeout(() => r(null), ms))]).catch(() => null);
  }

  function browserOf(ua) {
    if (navigator.brave) {
      const m = ua.match(/Chrome\/([\d]+)/);
      return 'Brave' + (m ? ' ' + m[1] : '');
    }
    const tests = [
      ['Edge', /Edg(?:e|A|iOS)?\/([\d.]+)/],
      ['Opera', /(?:OPR|Opera)\/([\d.]+)/],
      ['Samsung Internet', /SamsungBrowser\/([\d.]+)/],
      ['Vivaldi', /Vivaldi\/([\d.]+)/],
      ['Firefox', /(?:Firefox|FxiOS)\/([\d.]+)/],
      ['Chrome', /(?:Chrome|CriOS)\/([\d.]+)/],
      ['Safari', /Version\/([\d.]+).*Safari/],
    ];
    for (const [name, re] of tests) {
      const m = ua.match(re);
      if (m) return name + ' ' + m[1].split('.').slice(0, 2).join('.');
    }
    return null;
  }

  function engineOf(ua) {
    if (/(iPhone|iPad|iPod)/.test(ua)) return 'WebKit';
    if (/Gecko\/\d/.test(ua) && /Firefox/.test(ua)) return 'Gecko';
    if (/Chrome|Chromium|Edg|OPR/.test(ua)) return 'Blink';
    if (/AppleWebKit/.test(ua)) return 'WebKit';
    return null;
  }

  function osOf(ua, hints) {
    let m;
    if (/Windows NT 10/.test(ua)) {
      if (hints && hints.platformVersion) return parseInt(hints.platformVersion, 10) >= 13 ? 'Windows 11' : 'Windows 10';
      return 'Windows 10/11';
    }
    if ((m = ua.match(/Windows NT ([\d.]+)/))) return ({ '6.3': 'Windows 8.1', '6.2': 'Windows 8', '6.1': 'Windows 7' })[m[1]] || 'Windows';
    if ((m = ua.match(/Android ([\d.]+)/))) return 'Android ' + m[1];
    if ((m = ua.match(/(?:iPhone|iPad|iPod).*? OS ([\d_]+)/))) return 'iOS ' + m[1].replace(/_/g, '.');
    if (/Macintosh/.test(ua)) {
      if (navigator.maxTouchPoints > 1) return 'iPadOS';
      if (hints && hints.platformVersion) return 'macOS ' + hints.platformVersion.split('.').slice(0, 2).join('.');
      m = ua.match(/Mac OS X ([\d_.]+)/);
      return 'macOS' + (m ? ' ' + m[1].replace(/_/g, '.') : '');
    }
    if (/CrOS/.test(ua)) return 'ChromeOS';
    if (/Linux/.test(ua)) return 'Linux';
    return null;
  }

  /* Browsers often report a generic or rounded GPU model for privacy
     (e.g. a GTX 980 for any recent NVIDIA card), so only the brand is shown. */
  function gpuOf() {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!gl) return null;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const info = ext
        ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) + ' ' + gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
        : gl.getParameter(gl.VENDOR) + ' ' + gl.getParameter(gl.RENDERER);
      const brands = [
        ['NVIDIA', /nvidia|geforce|quadro|rtx|gtx/i],
        ['AMD', /\bamd\b|radeon|\bati\b/i],
        ['Intel', /intel/i],
        ['Apple', /apple/i],
        ['Qualcomm', /qualcomm|adreno/i],
        ['ARM', /\barm\b|mali/i],
        ['Imagination', /powervr|imagination/i],
        ['Software', /swiftshader|llvmpipe|basic render|software/i],
      ];
      for (const [name, re] of brands) if (re.test(info)) return name;
      return null;
    } catch (e) { return null; }
  }

  function uptime(ms) {
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (h ? h + 'h ' : '') + (h || m ? m + 'm ' : '') + sec + 's';
  }

  async function collect(S, lang) {
    const ua = navigator.userAgent || '';
    const nf = S.nf;
    let hints = null;
    if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
      hints = await withTimeout(navigator.userAgentData.getHighEntropyValues(['platformVersion', 'architecture', 'bitness']), 400);
    }
    let battery = null;
    if (navigator.getBattery) battery = await withTimeout(navigator.getBattery(), 400);

    const rows = [];
    const add = (k, v) => { if (v !== null && v !== undefined && v !== '') rows.push([k, String(v)]); };

    let os = osOf(ua, hints) || navigator.platform || nf.unknown;
    if (hints && hints.architecture) os += ' ' + hints.architecture + (hints.bitness ? '_' + hints.bitness : '');
    add(nf.os, os);
    add(nf.browser, browserOf(ua) || nf.unknown);
    add(nf.engine, engineOf(ua));
    add(nf.shell, 'bryan-sh 1.0');
    const dpr = window.devicePixelRatio || 1;
    add(nf.resolution, screen.width + 'x' + screen.height + (dpr !== 1 ? ' @' + Math.round(dpr * 100) / 100 + 'x' : ''));
    add(nf.window, window.innerWidth + 'x' + window.innerHeight);
    add(nf.depth, screen.colorDepth ? screen.colorDepth + '-bit' : null);
    add(nf.cpu, navigator.hardwareConcurrency ? navigator.hardwareConcurrency + ' ' + nf.threads : null);
    add(nf.memory, navigator.deviceMemory ? nf.atLeast + ' ' + navigator.deviceMemory + ' GB' : null);
    add(nf.gpu, gpuOf());
    add(nf.language, (navigator.languages && navigator.languages.length ? navigator.languages.slice(0, 3).join(', ') : navigator.language));
    let tz = null;
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { /* ignore */ }
    add(nf.timezone, tz);
    add(nf.localtime, new Date().toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA'));
    const conn = navigator.connection;
    let net = navigator.onLine ? nf.online : nf.offline;
    if (conn && conn.effectiveType) net += ' · ' + conn.effectiveType + (conn.downlink ? ' ~' + conn.downlink + ' Mb/s' : '');
    add(nf.network, net);
    add(nf.touch, navigator.maxTouchPoints > 0 ? nf.yes + ' (' + navigator.maxTouchPoints + ' ' + nf.points + ')' : nf.no);
    const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    add(nf.theme, dark ? nf.dark : nf.light);
    if (battery) add(nf.battery, Math.round(battery.level * 100) + '%' + (battery.charging ? ' (' + nf.charging + ')' : ''));
    add(nf.cookies, navigator.cookieEnabled ? nf.yes : nf.no);
    add(nf.uptime, uptime(performance.now()));
    return rows;
  }

  return { ASCII, collect };
})();

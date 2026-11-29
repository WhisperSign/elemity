// ==UserScript==
// @name         Google Unlocked
// @namespace    https://github.com/Magerko/google-unlocked
// @version      2.0.4
// @description  Shows domains removed from Google results by DMCA complaints, using the Lumen database.
// @license      MIT
// @homepageURL  https://github.com/Magerko/google-unlocked
// @supportURL   https://github.com/Magerko/google-unlocked/issues
// @match        *://www.google.com/search*
// @match        *://www.google.ad/search*
// @match        *://www.google.ae/search*
// @match        *://www.google.com.af/search*
// @match        *://www.google.com.ag/search*
// @match        *://www.google.com.ai/search*
// @match        *://www.google.am/search*
// @match        *://www.google.co.ao/search*
// @match        *://www.google.com.ar/search*
// @match        *://www.google.as/search*
// @match        *://www.google.at/search*
// @match        *://www.google.com.au/search*
// @match        *://www.google.az/search*
// @match        *://www.google.ba/search*
// @match        *://www.google.com.bd/search*
// @match        *://www.google.be/search*
// @match        *://www.google.bf/search*
// @match        *://www.google.bg/search*
// @match        *://www.google.com.bh/search*
// @match        *://www.google.bi/search*
// @match        *://www.google.bj/search*
// @match        *://www.google.com.bn/search*
// @match        *://www.google.com.bo/search*
// @match        *://www.google.com.br/search*
// @match        *://www.google.bs/search*
// @match        *://www.google.co.bw/search*
// @match        *://www.google.by/search*
// @match        *://www.google.com.bz/search*
// @match        *://www.google.ca/search*
// @match        *://www.google.cd/search*
// @match        *://www.google.cf/search*
// @match        *://www.google.cg/search*
// @match        *://www.google.ch/search*
// @match        *://www.google.ci/search*
// @match        *://www.google.co.ck/search*
// @match        *://www.google.cl/search*
// @match        *://www.google.cm/search*
// @match        *://www.google.cn/search*
// @match        *://www.google.com.co/search*
// @match        *://www.google.co.cr/search*
// @match        *://www.google.com.cu/search*
// @match        *://www.google.cv/search*
// @match        *://www.google.com.cy/search*
// @match        *://www.google.cz/search*
// @match        *://www.google.de/search*
// @match        *://www.google.dj/search*
// @match        *://www.google.dk/search*
// @match        *://www.google.dm/search*
// @match        *://www.google.com.do/search*
// @match        *://www.google.dz/search*
// @match        *://www.google.com.ec/search*
// @match        *://www.google.ee/search*
// @match        *://www.google.com.eg/search*
// @match        *://www.google.es/search*
// @match        *://www.google.com.et/search*
// @match        *://www.google.fi/search*
// @match        *://www.google.com.fj/search*
// @match        *://www.google.fm/search*
// @match        *://www.google.fr/search*
// @match        *://www.google.ga/search*
// @match        *://www.google.ge/search*
// @match        *://www.google.gg/search*
// @match        *://www.google.com.gh/search*
// @match        *://www.google.com.gi/search*
// @match        *://www.google.gl/search*
// @match        *://www.google.gm/search*
// @match        *://www.google.gp/search*
// @match        *://www.google.gr/search*
// @match        *://www.google.com.gt/search*
// @match        *://www.google.gy/search*
// @match        *://www.google.com.hk/search*
// @match        *://www.google.hn/search*
// @match        *://www.google.hr/search*
// @match        *://www.google.ht/search*
// @match        *://www.google.hu/search*
// @match        *://www.google.co.id/search*
// @match        *://www.google.ie/search*
// @match        *://www.google.co.il/search*
// @match        *://www.google.im/search*
// @match        *://www.google.co.in/search*
// @match        *://www.google.iq/search*
// @match        *://www.google.is/search*
// @match        *://www.google.it/search*
// @match        *://www.google.je/search*
// @match        *://www.google.com.jm/search*
// @match        *://www.google.jo/search*
// @match        *://www.google.co.jp/search*
// @match        *://www.google.co.ke/search*
// @match        *://www.google.com.kh/search*
// @match        *://www.google.ki/search*
// @match        *://www.google.kg/search*
// @match        *://www.google.co.kr/search*
// @match        *://www.google.com.kw/search*
// @match        *://www.google.kz/search*
// @match        *://www.google.la/search*
// @match        *://www.google.com.lb/search*
// @match        *://www.google.li/search*
// @match        *://www.google.lk/search*
// @match        *://www.google.co.ls/search*
// @match        *://www.google.lt/search*
// @match        *://www.google.lu/search*
// @match        *://www.google.lv/search*
// @match        *://www.google.com.ly/search*
// @match        *://www.google.co.ma/search*
// @match        *://www.google.md/search*
// @match        *://www.google.me/search*
// @match        *://www.google.mg/search*
// @match        *://www.google.mk/search*
// @match        *://www.google.ml/search*
// @match        *://www.google.mn/search*
// @match        *://www.google.ms/search*
// @match        *://www.google.com.mt/search*
// @match        *://www.google.mu/search*
// @match        *://www.google.mv/search*
// @match        *://www.google.mw/search*
// @match        *://www.google.com.mx/search*
// @match        *://www.google.com.my/search*
// @match        *://www.google.co.mz/search*
// @match        *://www.google.com.na/search*
// @match        *://www.google.com.nf/search*
// @match        *://www.google.com.ng/search*
// @match        *://www.google.com.ni/search*
// @match        *://www.google.ne/search*
// @match        *://www.google.nl/search*
// @match        *://www.google.no/search*
// @match        *://www.google.com.np/search*
// @match        *://www.google.nr/search*
// @match        *://www.google.nu/search*
// @match        *://www.google.co.nz/search*
// @match        *://www.google.com.om/search*
// @match        *://www.google.com.pa/search*
// @match        *://www.google.com.pe/search*
// @match        *://www.google.com.ph/search*
// @match        *://www.google.com.pk/search*
// @match        *://www.google.pl/search*
// @match        *://www.google.pn/search*
// @match        *://www.google.com.pr/search*
// @match        *://www.google.ps/search*
// @match        *://www.google.pt/search*
// @match        *://www.google.com.py/search*
// @match        *://www.google.com.qa/search*
// @match        *://www.google.ro/search*
// @match        *://www.google.ru/search*
// @match        *://www.google.rw/search*
// @match        *://www.google.com.sa/search*
// @match        *://www.google.com.sb/search*
// @match        *://www.google.sc/search*
// @match        *://www.google.se/search*
// @match        *://www.google.com.sg/search*
// @match        *://www.google.sh/search*
// @match        *://www.google.si/search*
// @match        *://www.google.sk/search*
// @match        *://www.google.com.sl/search*
// @match        *://www.google.sn/search*
// @match        *://www.google.so/search*
// @match        *://www.google.sm/search*
// @match        *://www.google.st/search*
// @match        *://www.google.com.sv/search*
// @match        *://www.google.td/search*
// @match        *://www.google.tg/search*
// @match        *://www.google.co.th/search*
// @match        *://www.google.com.tj/search*
// @match        *://www.google.tk/search*
// @match        *://www.google.tl/search*
// @match        *://www.google.tm/search*
// @match        *://www.google.tn/search*
// @match        *://www.google.to/search*
// @match        *://www.google.com.tr/search*
// @match        *://www.google.tt/search*
// @match        *://www.google.com.tw/search*
// @match        *://www.google.co.tz/search*
// @match        *://www.google.com.ua/search*
// @match        *://www.google.co.ug/search*
// @match        *://www.google.co.uk/search*
// @match        *://www.google.com.uy/search*
// @match        *://www.google.co.uz/search*
// @match        *://www.google.com.vc/search*
// @match        *://www.google.co.ve/search*
// @match        *://www.google.vg/search*
// @match        *://www.google.co.vi/search*
// @match        *://www.google.com.vn/search*
// @match        *://www.google.vu/search*
// @match        *://www.google.ws/search*
// @match        *://www.google.rs/search*
// @match        *://www.google.co.za/search*
// @match        *://www.google.co.zm/search*
// @match        *://www.google.co.zw/search*
// @match        *://www.google.cat/search*
// @match        https://lumendatabase.org/*
// @match        https://www.lumendatabase.org/*
// @match        https://chillingeffects.org/*
// @match        https://www.chillingeffects.org/*
// @match        http://chillingeffects.org/*
// @match        http://www.chillingeffects.org/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @grant        GM_openInTab
// @grant        GM_registerMenuCommand
// @connect      lumendatabase.org
// @connect      www.lumendatabase.org
// @connect      chillingeffects.org
// @connect      www.chillingeffects.org
// @noframes
// @run-at       document-idle
// ==/UserScript==

(function () {
'use strict';
(function () {
  'use strict';

  const BLOCK_ID = 'google-unlocked-block';
  const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
  const CACHE_PREFIX = 'gu:notice:';
  const COLLAPSED_LIMIT = 30;
  const NOTICE_HREF = /(?:lumendatabase\.org(?:\/|%2F)notices(?:\/|%2F)|chillingeffects\.org(?:\/|%2F)notice\.cgi[^\n\r\"'<>]*?[?&](?:sID|id)=)(\d+)/i;
  const NOTICE_HREF_GLOBAL = /(?:lumendatabase\.org(?:\/|%2F)notices(?:\/|%2F)|chillingeffects\.org(?:\/|%2F)notice\.cgi[^\n\r\"'<>]*?[?&](?:sID|id)=)(\d+)/gi;
  const LINE_RE = /^(.+?)\s+-\s+(\d+)\s+URLs?$/i;
  // Letters/digits/hyphens in dot-separated labels, optional leading "*.", at least one dot.
  const DOMAIN_RE = /^(\*\.)?[\p{L}\p{N}]([\p{L}\p{N}-]*[\p{L}\p{N}])?(\.[\p{L}\p{N}]([\p{L}\p{N}-]*[\p{L}\p{N}])?)+$/u;

  const STRINGS = {
    ru: {
      title: 'Сайты, удалённые из выдачи по жалобам DMCA',
      progress: (k, n) => `Загружено ${k} из ${n} жалоб`,
      failed: (f) => `Не удалось загрузить: ${f}`,
      unavailable: (n) => `Недоступно: ${n}`,
      reasonError: (m) => `ошибка: ${m}`,
      reasonGone: 'недоступна (удалена или скрыта в Lumen)',
      urls: (n) => `${n} URL`,
      search: 'искать на сайте',
      complaints: 'Жалобы:',
      empty: 'В загруженных жалобах доменов не найдено.',
      noIds: 'Нашли уведомление Google про удаления, но не удалось вытащить ID жалобы из ссылки. Откройте ссылку на Lumen вручную и проверьте, что это страница /notices/…',
      gate: 'Lumen просит подтвердить, что вы человек. Откройте Lumen, пройдите проверку (достаточно один раз за сессию) и вернитесь на эту вкладку.',
      gateTab: 'Открыли вкладку Lumen — пройдите проверку, мы вернёмся сюда сами.',
      limited: (time) => `Лимит Lumen: продолжим в ${time}`,
      tokenRejected: 'Токен Lumen не принят, работаем без него.',
      domainsOnly: 'Без исследовательского токена Lumen отдаёт только домены, не конкретные страницы. Это не готовые результаты с заголовками — дальше ищите вручную через «искать на сайте» (site:домен). Полные URL появляются с токеном.',
      setToken: 'Указать токен',
      getToken: 'Получить токен',
      open: 'Открыть Lumen',
      retry: 'Повторить',
      showAll: (n) => `Показать все (${n})`,
      showLess: 'Свернуть',
    },
    uk: {
      title: 'Сайти, видалені з видачі за скаргами DMCA',
      progress: (k, n) => `Завантажено ${k} з ${n} скарг`,
      failed: (f) => `Не вдалося завантажити: ${f}`,
      unavailable: (n) => `Недоступно: ${n}`,
      reasonError: (m) => `помилка: ${m}`,
      reasonGone: 'недоступна (видалена або прихована в Lumen)',
      urls: (n) => `${n} URL`,
      search: 'шукати на сайті',
      complaints: 'Скарги:',
      empty: 'У завантажених скаргах доменів не знайдено.',
      noIds: 'Знайшли повідомлення Google про видалення, але не вдалося витягнути ID скарги з посилання. Відкрийте посилання на Lumen вручну і перевірте, що це сторінка /notices/…',
      gate: 'Lumen просить підтвердити, що ви людина. Відкрийте Lumen, пройдіть перевірку (достатньо один раз за сесію) і поверніться на цю вкладку.',
      gateTab: 'Відкрили вкладку Lumen — пройдіть перевірку, ми повернемося сюди самі.',
      limited: (time) => `Ліміт Lumen: продовжимо о ${time}`,
      tokenRejected: 'Токен Lumen не прийнято, працюємо без нього.',
      domainsOnly: 'Без дослідницького токена Lumen віддає лише домени, не конкретні сторінки. Це не готові результати із заголовками — далі шукайте вручну через «шукати на сайті» (site:домен). Повні URL з’являються з токеном.',
      setToken: 'Вказати токен',
      getToken: 'Отримати токен',
      open: 'Відкрити Lumen',
      retry: 'Повторити',
      showAll: (n) => `Показати всі (${n})`,
      showLess: 'Згорнути',
    },
    en: {
      title: 'Sites removed from results by DMCA complaints',
      progress: (k, n) => `Loaded ${k} of ${n} complaints`,
      failed: (f) => `Failed to load: ${f}`,
      unavailable: (n) => `Unavailable: ${n}`,
      reasonError: (m) => `error: ${m}`,
      reasonGone: 'unavailable (removed or hidden in Lumen)',
      urls: (n) => `${n} URL${n === 1 ? '' : 's'}`,
      search: 'search this site',
      complaints: 'Complaints:',
      empty: 'No domains found in the loaded complaints.',
      noIds: 'Found Google’s removal notice, but could not extract a Lumen complaint ID from the link. Open the Lumen link manually and check that it is a /notices/… page.',
      gate: 'Lumen asks you to confirm you are human. Open Lumen, pass the check (once per session is enough) and come back to this tab.',
      gateTab: 'We opened a Lumen tab: pass the check there and we will bring you back here.',
      limited: (time) => `Lumen limit reached: we will continue at ${time}`,
      tokenRejected: 'Lumen token was rejected, working without it.',
      domainsOnly: 'Without a Lumen research token you only get domain names, not specific pages. These are not ready results with titles — follow up manually via “search this site” (site:domain). Full URLs appear when a token is set.',
      setToken: 'Set token',
      getToken: 'Get a token',
      open: 'Open Lumen',
      retry: 'Retry',
      showAll: (n) => `Show all (${n})`,
      showLess: 'Show less',
    },
  };

  function noticeHasUrls(data) {
    for (const w of (data && data.works) || []) {
      for (const d of w.domains || []) {
        if (d.urls && d.urls.length) return true;
      }
    }
    return false;
  }

  const MINUTE = 60000;
  const HOUR = 3600000;
  // Lumen allows 10/min and 30/h for anonymous notices/search paths; I keep a margin for manual browsing.
  const LIMITS_ANON = { minute: 9, hour: 28 };
  const LIMITS_TOKEN = { minute: 55, hour: Infinity };
  const MAX_URLS_PER_DOMAIN = 50;

  function nextHourStart(now) {
    return (Math.floor(now / HOUR) + 1) * HOUR;
  }

  // Lumen uses fixed windows aligned to the UTC epoch, so I count stamps inside the current minute/hour.
  function budgetCheck(stamps, now, blockedUntil, limits) {
    const lim = limits || LIMITS_ANON;
    if (blockedUntil && blockedUntil > now) return { limited: 'hour', resumeAt: blockedUntil };
    const hourStart = Math.floor(now / HOUR) * HOUR;
    const minuteStart = Math.floor(now / MINUTE) * MINUTE;
    let inHour = 0;
    let inMinute = 0;
    for (const t of stamps) {
      if (t >= hourStart) inHour++;
      if (t >= minuteStart) inMinute++;
    }
    if (inHour >= lim.hour) return { limited: 'hour', resumeAt: hourStart + HOUR + 2000 };
    if (inMinute >= lim.minute) return { limited: 'minute', resumeAt: minuteStart + MINUTE + 2000 };
    return { ok: true };
  }

  function parseNoticeJson(json) {
    let root = json && json.works ? json : null;
    if (!root && json && typeof json === 'object') {
      root = Object.values(json).find((v) => v && typeof v === 'object' && Array.isArray(v.works)) || null;
    }
    const works = [];
    for (const w of (root && root.works) || []) {
      const byHost = new Map();
      for (const item of w.infringing_urls || []) {
        const raw = typeof item === 'string' ? item : item && item.url;
        let u;
        try {
          u = new URL(String(raw).trim());
        } catch (e) {
          continue;
        }
        if (u.protocol !== 'http:' && u.protocol !== 'https:') continue;
        u.hash = '';
        const domain = u.hostname.toLowerCase();
        if (!isValidDomain(domain)) continue;
        let e = byHost.get(domain);
        if (!e) {
          e = { domain, count: 0, urls: [] };
          byHost.set(domain, e);
        }
        e.count++;
        if (e.urls.length < MAX_URLS_PER_DOMAIN && !e.urls.includes(u.href)) e.urls.push(u.href);
      }
      works.push({ description: String(w.description || '').replace(/\s+/g, ' ').trim(), domains: [...byHost.values()] });
    }
    return { works };
  }

  function strings(lang) {
    const l = String(lang || '').toLowerCase();
    if (l.startsWith('ru')) return STRINGS.ru;
    if (l.startsWith('uk')) return STRINGS.uk;
    return STRINGS.en;
  }

  function unwrapHref(raw) {
    let s = String(raw || '');
    for (let i = 0; i < 2; i++) {
      try {
        s = decodeURIComponent(s);
      } catch (e) {
        break;
      }
    }
    try {
      const u = new URL(s, 'https://www.google.com');
      const nested = u.searchParams.get('q') || u.searchParams.get('url');
      if (nested && /lumendatabase\.org|chillingeffects\.org/i.test(nested)) return nested;
    } catch (e) { /* keep s */ }
    return s;
  }

  function collectNoticeIdsFromText(text, seen, out) {
    NOTICE_HREF_GLOBAL.lastIndex = 0;
    let m;
    const src = String(text || '');
    while ((m = NOTICE_HREF_GLOBAL.exec(src))) {
      if (!seen.has(m[1])) {
        seen.add(m[1]);
        out.push(m[1]);
      }
    }
  }

  function findNoticeIds(doc) {
    const seen = new Set();
    const out = [];
    const anchors = doc.querySelectorAll('a[href], area[href]');
    for (const a of anchors) {
      const href = a.getAttribute('href') || '';
      const ping = a.getAttribute('ping') || '';
      if (!/lumen|chillingeffects|%2flumen|%2fchillingeffects/i.test(href + ' ' + ping)) continue;
      collectNoticeIdsFromText(href, seen, out);
      collectNoticeIdsFromText(ping, seen, out);
      collectNoticeIdsFromText(unwrapHref(href), seen, out);
      collectNoticeIdsFromText(unwrapHref(ping), seen, out);
    }
    // Mobile/RU SERPs often bury the ID only inside encoded /url?q=… markup.
    if (doc.documentElement) collectNoticeIdsFromText(doc.documentElement.innerHTML, seen, out);
    return out;
  }

  function hasRemovalFooter(doc) {
    const html = doc.documentElement ? doc.documentElement.innerHTML : '';
    if (/lumendatabase\.org|LumenDatabase\.org|chillingeffects\.org/i.test(html)) return true;
    const text = (doc.body && (doc.body.innerText || doc.body.textContent)) || '';
    return /LumenDatabase\.org|lumendatabase\.org|chillingeffects\.org/i.test(text);
  }

  function detectGate(html, finalUrl) {
    const text = String(html || '');
    if (/\/captcha_gateway/i.test(String(finalUrl || '')) || /<form[^>]+action=["']\/captcha_gateway/i.test(text)) {
      return 'captcha';
    }
    const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(text);
    const looksLikeNotice = /class="[^"]*\bwork\b/.test(text);
    if ((title && /not a bot/i.test(title[1])) || (/anubis/i.test(text) && !looksLikeNotice)) {
      return 'anubis';
    }
    return null;
  }

  function isValidDomain(d) {
    return d.length <= 253 && DOMAIN_RE.test(d);
  }

  function parseNotice(html, DOMParserCtor) {
    const doc = new DOMParserCtor().parseFromString(String(html), 'text/html');
    const works = [];
    for (const li of doc.querySelectorAll('li.work')) {
      const descEl = li.querySelector('.description .field');
      const description = descEl ? descEl.textContent.replace(/\s+/g, ' ').trim() : '';
      const domains = [];
      for (const item of li.querySelectorAll('li.infringing_url')) {
        const m = LINE_RE.exec(item.textContent.trim());
        if (!m) continue;
        const domain = m[1].trim().toLowerCase();
        if (!isValidDomain(domain)) continue;
        domains.push({ domain, count: parseInt(m[2], 10) });
      }
      works.push({ description, domains });
    }
    return { works };
  }

  function aggregate(results) {
    const map = new Map();
    for (const notice of results) {
      if (!notice || !notice.works) continue;
      for (const work of notice.works) {
        for (const { domain, count, urls } of work.domains) {
          let e = map.get(domain);
          if (!e) {
            e = { domain, count: 0, descriptions: [], urls: [] };
            map.set(domain, e);
          }
          e.count += count;
          for (const u of urls || []) {
            if (e.urls.length < MAX_URLS_PER_DOMAIN && !e.urls.includes(u)) e.urls.push(u);
          }
          if (work.description && !e.descriptions.includes(work.description)) {
            e.descriptions.push(work.description);
          }
        }
      }
    }
    return [...map.values()].sort((a, b) => b.count - a.count || a.domain.localeCompare(b.domain));
  }

  function bareDomain(domain) {
    return domain.replace(/^\*\./, '');
  }

  function buildSiteSearchUrl(loc, domain) {
    const base = new URL(loc.href);
    const q = base.searchParams.get('q') || '';
    const url = new URL('/search', base.origin);
    url.searchParams.set('q', ('site:' + bareDomain(domain) + ' ' + q).trim());
    return url.href;
  }

  function el(doc, tag, props, children) {
    const e = doc.createElement(tag);
    if (props) {
      for (const k of Object.keys(props)) {
        if (k === 'style') e.setAttribute('style', props[k]);
        else if (k === 'text') e.textContent = props[k];
        else e.setAttribute(k, props[k]);
      }
    }
    for (const c of children || []) e.appendChild(c);
    return e;
  }

  const BORDER = '1px solid color-mix(in srgb, currentColor 25%, transparent)';
  const MUTED = 'opacity:.7;';

  function findInsertion(doc) {
    const botstuff = doc.getElementById('botstuff');
    if (botstuff) return { parent: botstuff, before: botstuff.firstChild };
    let link = null;
    for (const a of doc.querySelectorAll('a[href]')) {
      const href = a.getAttribute('href') || '';
      if (/lumendatabase\.org|chillingeffects\.org|%2flumen|%2fchillingeffects/i.test(href)) {
        link = a;
        break;
      }
    }
    if (link) {
      let node = link.closest('div') || link;
      while (node.parentElement && node.parentElement !== doc.body && node.parentElement.children.length === 1) {
        node = node.parentElement;
      }
      if (node.parentNode) return { parent: node.parentNode, before: node };
    }
    return { parent: doc.getElementById('search') || doc.body, before: null };
  }

  async function run(opts) {
    const doc = opts.document;
    const loc = opts.location;
    const { fetchNotice, storage } = opts;
    const pageLang = doc.documentElement && doc.documentElement.getAttribute('lang');
    const t = strings(opts.language !== undefined ? opts.language : (pageLang || (typeof navigator !== 'undefined' ? navigator.language : '')));
    const sleep = opts.sleep || ((ms) => new Promise((r) => setTimeout(r, ms)));
    const now = opts.now || (() => Date.now());
    const delayMs = opts.delayMs !== undefined ? opts.delayMs : 2500;
    const DP = opts.DOMParser || globalThis.DOMParser;
    const wantFullUrls = () => (typeof opts.forceFullUrls === 'function' ? !!opts.forceFullUrls() : !!opts.forceFullUrls);

    if (doc.getElementById(BLOCK_ID)) return null;

    const ids = [];
    const results = new Map();
    const failed = new Map();
    const unavailable = new Set();
    let status = 'idle'; // idle | loading | done | gate | rate | noids
    let pumping = false;
    let expanded = false;
    let block = null;
    let observer = null;
    let gateAnnounced = false;
    let limitedUntil = 0;
    let limitTimer = null;
    let tokenRejected = false;
    let missingIds = false;
    const cacheChecked = new Set();
    const openDomains = new Set();
    const formatTime = opts.formatTime || ((ms) => new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    const setTimer = opts.setTimer || ((fn, ms) => setTimeout(fn, ms));

    async function readCache(id) {
      try {
        const rec = await storage.get(CACHE_PREFIX + id);
        if (rec && rec.data && now() - rec.t < CACHE_TTL_MS) return rec.data;
      } catch (e) { /* cache is optional */ }
      return null;
    }

    async function writeCache(id, data) {
      try {
        await storage.set(CACHE_PREFIX + id, { t: now(), data });
      } catch (e) { /* cache is optional */ }
    }

    function firstPendingId() {
      return ids.find((id) => !results.has(id));
    }

    function noticeUrl(id) {
      return 'https://lumendatabase.org/notices/' + id;
    }

    function button(label, onClick) {
      const b = el(doc, 'button', {
        type: 'button',
        text: label,
        style: 'cursor:pointer;color:inherit;background:color-mix(in srgb, currentColor 10%, transparent);border:' + BORDER + ';border-radius:6px;padding:4px 10px;margin:6px 8px 0 0;font:inherit;',
      });
      b.addEventListener('click', onClick);
      return b;
    }

    function render() {
      if (!block) {
        block = el(doc, 'div', {
          id: BLOCK_ID,
          style: 'color:inherit;border:' + BORDER + ';border-radius:8px;padding:12px 16px;margin:12px 0;font-size:14px;line-height:1.5;',
        });
        const pos = findInsertion(doc);
        pos.parent.insertBefore(block, pos.before);
      }
      while (block.firstChild) block.removeChild(block.firstChild);

      block.appendChild(el(doc, 'div', { style: 'font-weight:600;font-size:16px;margin-bottom:4px;', text: t.title }));

      let progress = t.progress(results.size - unavailable.size, ids.length);
      if (unavailable.size) progress += '. ' + t.unavailable(unavailable.size);
      if (failed.size) progress += '. ' + t.failed(failed.size);
      block.appendChild(el(doc, 'div', { style: MUTED + 'margin-bottom:8px;', text: progress }));

      if (tokenRejected) {
        block.appendChild(el(doc, 'div', { style: MUTED + 'margin-bottom:8px;', text: t.tokenRejected }));
      }

      if (missingIds || status === 'noids') {
        const box = el(doc, 'div', { style: 'border:' + BORDER + ';border-radius:6px;padding:8px 12px;margin-bottom:8px;' });
        box.appendChild(el(doc, 'div', { text: t.noIds }));
        box.appendChild(button(t.retry, retry));
        block.appendChild(box);
      }

      const previewRows = aggregate(ids.map((id) => results.get(id)).filter(Boolean));
      const hasFullUrls = previewRows.some((r) => r.urls && r.urls.length);
      if (previewRows.length && !hasFullUrls) {
        const note = el(doc, 'div', { style: MUTED + 'margin-bottom:8px;' });
        note.appendChild(el(doc, 'div', { text: t.domainsOnly }));
        const actions = el(doc, 'div', { style: 'margin-top:6px;' });
        if (typeof opts.onSetToken === 'function') {
          actions.appendChild(button(t.setToken, () => opts.onSetToken()));
        }
        actions.appendChild(el(doc, 'a', {
          href: 'https://lumendatabase.org/pages/researchers',
          target: '_blank',
          rel: 'noopener noreferrer',
          style: 'color:inherit;margin-right:12px;text-decoration:underline;',
          text: t.getToken,
        }));
        note.appendChild(actions);
        block.appendChild(note);
      }

      if (status === 'gate' || status === 'limited') {
        const box = el(doc, 'div', { style: 'border:' + BORDER + ';border-radius:6px;padding:8px 12px;margin-bottom:8px;' });
        box.appendChild(el(doc, 'div', { text: status === 'gate' ? (opts.gateMode === 'tab' ? t.gateTab : t.gate) : t.limited(formatTime(limitedUntil)) }));
        if (status === 'gate') {
          box.appendChild(button(t.open, () => {
            const id = firstPendingId() || ids[0];
            if (id) opts.openWindow ? opts.openWindow(noticeUrl(id)) : doc.defaultView.open(noticeUrl(id), '_blank', 'noopener,noreferrer');
          }));
        }
        box.appendChild(button(t.retry, retry));
        block.appendChild(box);
      }

      const rows = previewRows;
      if (!rows.length && status === 'done') {
        block.appendChild(el(doc, 'div', { style: MUTED, text: t.empty }));
      }
      const shown = expanded ? rows : rows.slice(0, COLLAPSED_LIMIT);
      const list = el(doc, 'ul', { style: 'list-style:none;margin:0;padding:0;' });
      for (const row of shown) {
        const li = el(doc, 'li', { style: 'display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;padding:2px 0;' });
        const href = 'https://' + bareDomain(row.domain) + '/';
        const a = el(doc, 'a', { href, target: '_blank', rel: 'noopener noreferrer', style: 'color:inherit;font-weight:600;text-decoration:underline;', text: row.domain });
        if (row.descriptions.length) a.setAttribute('title', row.descriptions.slice(0, 10).join('\n'));
        li.appendChild(a);
        if (row.urls.length) {
          const toggle = button(t.urls(row.count), () => {
            if (openDomains.has(row.domain)) openDomains.delete(row.domain);
            else openDomains.add(row.domain);
            render();
          });
          toggle.setAttribute('style', 'cursor:pointer;color:inherit;background:none;border:0;padding:0;font:inherit;opacity:.7;text-decoration:underline dotted;');
          li.appendChild(toggle);
        } else {
          li.appendChild(el(doc, 'span', { style: MUTED, text: t.urls(row.count) }));
        }
        li.appendChild(el(doc, 'a', {
          href: buildSiteSearchUrl(loc, row.domain),
          style: 'color:inherit;opacity:.7;text-decoration:underline;',
          text: t.search,
        }));
        if (row.urls.length && openDomains.has(row.domain)) {
          const sub = el(doc, 'ul', { style: 'flex-basis:100%;margin:0 0 4px 16px;padding:0;list-style:none;font-size:12px;word-break:break-all;' });
          for (const u of row.urls) {
            sub.appendChild(el(doc, 'li', null, [el(doc, 'a', { href: u, target: '_blank', rel: 'noopener noreferrer', style: 'color:inherit;opacity:.85;', text: u })]));
          }
          li.appendChild(sub);
        }
        list.appendChild(li);
      }
      block.appendChild(list);
      if (rows.length > COLLAPSED_LIMIT) {
        block.appendChild(button(expanded ? t.showLess : t.showAll(rows.length), () => {
          expanded = !expanded;
          render();
        }));
      }

      if (ids.length) {
        const foot = el(doc, 'div', { style: MUTED + 'margin-top:8px;font-size:12px;word-break:break-word;' });
        foot.appendChild(doc.createTextNode(t.complaints + ' '));
        ids.forEach((id, i) => {
          if (i) foot.appendChild(doc.createTextNode(', '));
          const reason = failed.get(id) || (unavailable.has(id) ? t.reasonGone : '');
          const link = el(doc, 'a', { href: noticeUrl(id), target: '_blank', rel: 'noopener noreferrer', style: 'color:inherit;', text: '#' + id + (reason ? ' \u2715' : '') });
          if (reason) link.setAttribute('title', reason);
          foot.appendChild(link);
        });
        block.appendChild(foot);
      }
    }

    async function ensureCached(id) {
      if (cacheChecked.has(id)) return;
      cacheChecked.add(id);
      const cached = await readCache(id);
      if (!cached) return;
      // Domain-only HTML cache must not block a later token fetch of full URLs.
      if (wantFullUrls() && !cached.unavailable && !noticeHasUrls(cached)) return;
      results.set(id, cached);
      if (cached.unavailable) unavailable.add(id);
    }

    function fail(id, reason, detail) {
      failed.set(id, reason);
      console.warn('[Google Unlocked] notice', id, detail || reason);
    }

    function enterLimited(at) {
      status = 'limited';
      limitedUntil = at;
      clearTimeout(limitTimer);
      limitTimer = setTimer(() => {
        if (status === 'limited' && !pumping) retry();
      }, Math.max(0, at - now()));
      if (limitTimer && limitTimer.unref) limitTimer.unref();
    }

    async function pump() {
      if (pumping) return;
      pumping = true;
      status = 'loading';
      render();
      try {
        // Cached complaints are shown first, regardless of any limit.
        for (const id of ids) await ensureCached(id);
        render();
        let fetchedLive = false;
        for (const id of ids) {
          if (results.has(id) || failed.has(id)) continue;
          await ensureCached(id);
          if (results.has(id)) {
            render();
            continue;
          }
          if (fetchedLive) await sleep(delayMs);
          fetchedLive = true;
          let res;
          try {
            res = await fetchNotice(id);
          } catch (e) {
            const msg = String((e && e.message) || e);
            fail(id, t.reasonError(msg));
            render();
            continue;
          }
          if (res.limited) {
            enterLimited(res.resumeAt);
            return;
          }
          if (res.tokenRejected) tokenRejected = true;
          if (!res.json && detectGate(res.html, res.url)) {
            status = 'gate';
            if (!gateAnnounced) {
              gateAnnounced = true;
              if (opts.onGate) opts.onGate();
            }
            return;
          }
          if (res.status === 429) {
            // Lumen sends no Retry-After and 429s count towards the limit, so I wait for the next UTC hour.
            enterLimited(nextHourStart(now()));
            return;
          }
          if (res.status === 404 || res.status === 410) {
            // Removed or hidden in Lumen: cache it as empty so it never costs request budget again.
            const gone = { works: [], unavailable: true };
            results.set(id, gone);
            unavailable.add(id);
            await writeCache(id, gone);
            render();
            continue;
          }
          if (res.status !== 200) {
            const text = String(res.html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
            fail(id, 'HTTP ' + res.status, 'HTTP ' + res.status + ' ' + res.url + ' ' + text);
            render();
            continue;
          }
          const parsed = res.json ? parseNoticeJson(res.json) : parseNotice(res.html, DP);
          results.set(id, parsed);
          await writeCache(id, parsed);
          render();
        }
        status = 'done';
        if (observer) {
          observer.disconnect();
          observer = null;
        }
      } finally {
        pumping = false;
        render();
      }
    }

    function retry() {
      clearTimeout(limitTimer);
      failed.clear();
      if (wantFullUrls()) {
        for (const id of [...results.keys()]) {
          const data = results.get(id);
          if (data && !data.unavailable && !noticeHasUrls(data)) {
            results.delete(id);
            cacheChecked.delete(id);
          }
        }
      }
      addIds(findNoticeIds(doc));
      if (!ids.length) {
        if (hasRemovalFooter(doc)) showMissingIds();
        return Promise.resolve();
      }
      missingIds = false;
      return pump();
    }

    function addIds(found) {
      let added = false;
      for (const id of found) {
        if (!ids.includes(id)) {
          ids.push(id);
          added = true;
        }
      }
      return added;
    }

    function showMissingIds() {
      missingIds = true;
      status = 'noids';
      render();
    }

    function scan() {
      if (addIds(findNoticeIds(doc)) && !pumping && (status === 'idle' || status === 'done' || status === 'noids')) {
        missingIds = false;
        pump();
        return;
      }
      if (!ids.length && !missingIds && hasRemovalFooter(doc) && (status === 'idle' || status === 'noids')) {
        showMissingIds();
      }
    }

    doc.addEventListener('visibilitychange', () => {
      if (doc.visibilityState === 'visible' && status === 'gate' && !pumping) retry();
    });

    // Resume after Lumen captcha, or after the user sets a research token.
    doc.addEventListener('google-unlocked:retry', () => {
      if (!pumping && status !== 'loading') retry();
    });

    const MO = (doc.defaultView && doc.defaultView.MutationObserver) || globalThis.MutationObserver;
    if (MO && doc.body) {
      let timer = null;
      observer = new MO(() => {
        clearTimeout(timer);
        timer = setTimeout(scan, 300);
      });
      observer.observe(doc.body, { childList: true, subtree: true });
      // Mobile SERPs often inject the Lumen footer late after scroll.
      const giveUp = setTimeout(() => {
        if (observer) observer.disconnect();
        observer = null;
      }, 180000);
      if (giveUp && giveUp.unref) giveUp.unref();
    }

    addIds(findNoticeIds(doc));
    if (ids.length) await pump();
    else if (hasRemovalFooter(doc)) showMissingIds();

    return {
      retry,
      get status() { return status; },
      get ids() { return ids.slice(); },
    };
  }

  const api = { budgetCheck, parseNoticeJson, nextHourStart, LIMITS_ANON, LIMITS_TOKEN, findNoticeIds, hasRemovalFooter, unwrapHref, detectGate, parseNotice, aggregate, buildSiteSearchUrl, noticeHasUrls, run, strings, BLOCK_ID };
  globalThis.GoogleUnlocked = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();

const GU = globalThis.GoogleUnlocked;
const LUMEN_ORIGIN = 'https://lumendatabase.org';
const LUMEN_ABOUT = LUMEN_ORIGIN + '/pages/about';
const HOST_PING_KEY = 'gu:hostPing';
const LUMEN_READY_KEY = 'gu:lumenReady';
const REQ_KEY = 'gu:hostReq';
const RES_PREFIX = 'gu:hostRes:';
const TOKEN_KEY = 'gu:lumenToken';
const TOKEN_REJECTED_KEY = 'gu:tokenRejected';
const BUDGET_KEY = 'gu:lumenBudget';
const TOKEN_BUDGET_KEY = 'gu:tokenBudget';
const HOST_STALE_MS = 8000;
const HOST_WAIT_MS = 25000;
const RES_WAIT_MS = 45000;
const HOUR_MS = 3600000;
const MAX_MINUTE_WAIT_MS = 25000;

const isLumen = /(^|\.)(lumendatabase|chillingeffects)\.org$/i.test(location.hostname);

function gmGet(key, def) {
  try {
    const v = GM_getValue(key, def);
    return v === undefined ? def : v;
  } catch (e) {
    return def;
  }
}

function gmSet(key, val) {
  GM_setValue(key, val);
}

function gmDel(key) {
  try {
    GM_deleteValue(key);
  } catch (e) { /* optional */ }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function nonce() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

function waitValue(key, timeoutMs, accept) {
  return new Promise((resolve, reject) => {
    let done = false;
    const finish = (fn, arg) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try {
        GM_removeValueChangeListener(lid);
      } catch (e) { /* ignore */ }
      fn(arg);
    };
    const lid = GM_addValueChangeListener(key, (_n, _o, v) => {
      if (v == null) return;
      if (accept && !accept(v)) return;
      finish(resolve, v);
    });
    const timer = setTimeout(() => finish(reject, new Error('timeout')), timeoutMs);
    // Catch a value written just before the listener attached.
    Promise.resolve().then(() => {
      if (done) return;
      const cur = gmGet(key, null);
      if (cur != null && (!accept || accept(cur))) finish(resolve, cur);
    });
  });
}

function xhr(url, headers) {
  return new Promise((resolve, reject) => {
    GM_xmlhttpRequest({
      method: 'GET',
      url,
      headers: headers || {},
      anonymous: !!(headers && headers['X-Authentication-Token']),
      onload: (r) => {
        let json = null;
        const ct = String((r.responseHeaders || '').match(/content-type:\s*([^\n\r]+)/i)?.[1] || '');
        if (/json/i.test(ct) || /\.json(\?|$)/i.test(url)) {
          try {
            json = JSON.parse(r.responseText);
          } catch (e) { /* keep html path */ }
        }
        resolve({
          status: r.status,
          url: r.finalUrl || url,
          html: r.responseText || '',
          json,
        });
      },
      onerror: () => reject(new Error('network error')),
      ontimeout: () => reject(new Error('timeout')),
    });
  });
}

function freshStamps(b, now) {
  return (b.stamps || []).filter((t) => t > now - HOUR_MS);
}

function getBudget(key) {
  return gmGet(key, null) || { stamps: [], blockedUntil: 0 };
}

function peekBudget(key, limits) {
  const b = getBudget(key);
  const now = Date.now();
  return GU.budgetCheck(freshStamps(b, now), now, b.blockedUntil, limits);
}

async function reserve(key, limits) {
  for (;;) {
    const b = getBudget(key);
    const now = Date.now();
    b.stamps = freshStamps(b, now);
    const v = GU.budgetCheck(b.stamps, now, b.blockedUntil, limits);
    if (v.ok) {
      b.stamps.push(now);
      gmSet(key, b);
      return v;
    }
    if (v.limited === 'minute' && v.resumeAt - now <= MAX_MINUTE_WAIT_MS) {
      await sleep(v.resumeAt - now);
      continue;
    }
    return v;
  }
}

function blockUntilNextHour() {
  const b = getBudget(BUDGET_KEY);
  b.blockedUntil = GU.nextHourStart(Date.now());
  gmSet(BUDGET_KEY, b);
  return { limited: 'hour', resumeAt: b.blockedUntil };
}

function recordStamp(key) {
  const b = getBudget(key);
  const now = Date.now();
  b.stamps = freshStamps(b, now);
  b.stamps.push(now);
  gmSet(key, b);
}

function hostIsAlive() {
  const t = gmGet(HOST_PING_KEY, 0);
  return typeof t === 'number' && Date.now() - t < HOST_STALE_MS;
}

function openLumenTab(active) {
  GM_openInTab(LUMEN_ABOUT, { active: !!active, insert: true, setParent: true });
}

function hostNoticePath(id) {
  if (/(^|\.)chillingeffects\.org$/i.test(location.hostname)) return '/notice.cgi?sID=' + encodeURIComponent(String(id));
  return '/notices/' + encodeURIComponent(String(id));
}

async function ensureHost(active) {
  if (hostIsAlive()) return true;
  const since = Date.now();
  openLumenTab(active);
  try {
    // Require a ping created after we opened the tab, so a stale value cannot win the race.
    await waitValue(HOST_PING_KEY, HOST_WAIT_MS, (v) => typeof v === 'number' && v >= since);
    return true;
  } catch (e) {
    return hostIsAlive();
  }
}

async function hostFetch(id) {
  const n = nonce();
  const resKey = RES_PREFIX + n;
  gmDel(resKey);
  // Listener before request to avoid missing a fast reply.
  const waiter = waitValue(resKey, RES_WAIT_MS);
  gmSet(REQ_KEY, { id: String(id), nonce: n, t: Date.now() });
  try {
    const res = await waiter;
    gmDel(resKey);
    if (res && res.error) throw new Error(res.error);
    return res;
  } catch (e) {
    gmDel(resKey);
    throw e;
  }
}

async function loadViaToken(id, token) {
  const v = await reserve(TOKEN_BUDGET_KEY, GU.LIMITS_TOKEN);
  if (v.limited) return v;
  const res = await xhr(LUMEN_ORIGIN + '/notices/' + id + '.json', {
    'X-Authentication-Token': token,
    Accept: 'application/json',
  });
  if (res.status === 401 || res.status === 403) return { rejected: true };
  if (res.status === 429) {
    return { limited: 'minute', resumeAt: (Math.floor(Date.now() / 60000) + 1) * 60000 + 2000 };
  }
  if (res.json) return { status: 200, url: res.url, json: res.json };
  return { status: res.status, url: res.url, html: res.html || '' };
}

async function loadViaHost(id) {
  const pre = peekBudget(BUDGET_KEY);
  if (pre.limited === 'hour') return pre;

  if (!(await ensureHost(false))) {
    throw new Error('Lumen tab did not start (allow popups for the userscript manager)');
  }

  for (let attempt = 0; attempt < 2; attempt++) {
    const v = await reserve(BUDGET_KEY);
    if (v.limited) return v;
    let res;
    try {
      res = await hostFetch(id);
    } catch (e) {
      // Host may have died mid-request; reopen once.
      if (attempt === 0 && (await ensureHost(false))) continue;
      throw e;
    }
    if (GU.detectGate(res.html, res.url)) {
      await ensureHost(true);
      return { status: 403, url: 'https://lumendatabase.org/captcha_gateway', html: res.html || '' };
    }
    if (res.status === 429) return blockUntilNextHour();
    return res;
  }
  await ensureHost(true);
  return { status: 403, url: 'https://lumendatabase.org/captcha_gateway', html: '' };
}

async function fetchNotice(id) {
  const token = String(gmGet(TOKEN_KEY, '') || '').trim();
  const rejected = !!gmGet(TOKEN_REJECTED_KEY, false);
  if (token && !rejected) {
    try {
      const r = await loadViaToken(id, token);
      if (!r.rejected) return r;
      gmSet(TOKEN_REJECTED_KEY, true);
      const viaHost = await loadViaHost(id);
      viaHost.tokenRejected = true;
      return viaHost;
    } catch (e) {
      // Fall through to the tab host if the token path fails hard.
    }
  }
  return loadViaHost(id);
}

const storage = {
  async get(key) {
    return gmGet(key, undefined);
  },
  async set(key, val) {
    gmSet(key, val);
  },
};

function runLumenHost() {
  const ping = () => gmSet(HOST_PING_KEY, Date.now());
  ping();
  setInterval(ping, 2000);

  const path = location.pathname || '';
  const gated = /\/captcha_gateway/i.test(location.href) || /not a bot/i.test(document.title || '');
  if (!gated) {
    gmSet(LUMEN_READY_KEY, Date.now());
    if (/^\/(notices|search)/i.test(path)) recordStamp(BUDGET_KEY);
  }

  GM_addValueChangeListener(REQ_KEY, async (_name, _old, req, remote) => {
    if (!req || !req.id || !req.nonce) return;
    // Ignore the local echo from GM_setValue in this same tab when the manager reports it.
    if (remote === false) return;
    const resKey = RES_PREFIX + req.nonce;
    try {
      if (/\/captcha_gateway/i.test(location.href) || /not a bot/i.test(document.title || '')) {
        gmSet(resKey, {
          status: 403,
          url: location.href,
          html: document.documentElement ? document.documentElement.outerHTML : '',
        });
        return;
      }
      const res = await fetch(hostNoticePath(req.id), { credentials: 'include' });
      const html = await res.text();
      gmSet(resKey, { status: res.status, url: res.url, html });
    } catch (e) {
      gmSet(resKey, { error: String((e && e.message) || e) });
    }
  });
}

function promptToken() {
  const lang = String((document.documentElement && document.documentElement.lang) || (typeof navigator !== 'undefined' ? navigator.language : '') || '').toLowerCase();
  const cur = String(gmGet(TOKEN_KEY, '') || '');
  const msg = lang.startsWith('ru')
    ? 'Исследовательский токен Lumen (пустая строка — сбросить).\nБез токена видны только домены; с токеном — полные URL удалённых страниц.'
    : lang.startsWith('uk')
      ? 'Дослідницький токен Lumen (порожній рядок — скинути).\nБез токена видно лише домени; з токеном — повні URL видалених сторінок.'
      : 'Lumen research token (empty to clear).\nWithout a token you only get domains; with a token you get full removed-page URLs.';
  const next = prompt(msg, cur);
  if (next === null) return false;
  gmSet(TOKEN_KEY, next.trim());
  gmSet(TOKEN_REJECTED_KEY, false);
  return true;
}

function runGoogleClient() {
  try {
    GM_registerMenuCommand('Google Unlocked: set Lumen token', () => {
      if (promptToken()) document.dispatchEvent(new CustomEvent('google-unlocked:retry'));
    });
    GM_registerMenuCommand('Google Unlocked: clear notice cache', () => {
      alert('Clear this script storage in Tampermonkey/Violentmonkey to drop the notice cache and budgets.');
    });
  } catch (e) { /* menu is optional */ }

  GM_addValueChangeListener(LUMEN_READY_KEY, (_n, _o, _v, remote) => {
    if (remote === false) return;
    document.dispatchEvent(new CustomEvent('google-unlocked:retry'));
  });

  GU.run({
    document,
    location,
    fetchNotice,
    storage,
    gateMode: 'tab',
    openWindow: (url) => GM_openInTab(url || LUMEN_ABOUT, { active: true, insert: true, setParent: true }),
    onGate: () => {
      ensureHost(true).catch(() => {});
    },
    forceFullUrls: () => {
      const token = String(gmGet(TOKEN_KEY, '') || '').trim();
      return !!token && !gmGet(TOKEN_REJECTED_KEY, false);
    },
    onSetToken: () => {
      if (promptToken()) document.dispatchEvent(new CustomEvent('google-unlocked:retry'));
    },
  });
}

if (isLumen) runLumenHost();
else runGoogleClient();

})();

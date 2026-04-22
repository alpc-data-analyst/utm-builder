/* =========================================================
   UTM Builder + Validator
   By Antonio Luis Pérez Carmona
   Vanilla JS. No framework, no tracking, no uploads.
   ========================================================= */

(function () {
  'use strict';

  /* =========================
     i18n
     ========================= */
  const I18N = {
    es: {
      skipLink: 'Saltar al contenido',
      tagline: 'Construye y valida UTMs consistentes, en local.',
      portfolio: 'Portfolio',
      privacy: 'Todo se ejecuta en tu navegador. Cero uploads, cero tracking.',

      tabBuilder: 'Builder',
      tabValidator: 'Validator',
      tabBulk: 'Bulk',
      tabRecents: 'Recientes',

      strict: 'Modo estricto',
      strictOn: 'Modo estricto activado',
      strictOff: 'Modo estricto desactivado',

      builderTitle: 'Builder',
      builderSub: 'Formulario con plantillas por canal. Todo se actualiza en vivo.',
      fieldTemplate: 'Plantilla por canal',
      tplNone: 'Sin plantilla',
      tplEmail: 'Email',
      tplGoogleAds: 'Google Ads',
      tplMetaAds: 'Meta Ads',
      tplLinkedinAds: 'LinkedIn Ads',
      tplOrganicSocial: 'Organic Social',
      tplInfluencer: 'Influencer / Partner',
      tplQrPrint: 'QR / Print',

      fieldBaseUrl: 'URL base',
      hintBaseUrl: 'Sin parámetros. Los UTMs se añaden debajo.',
      fieldSource: 'utm_source *',
      fieldMedium: 'utm_medium *',
      fieldCampaign: 'utm_campaign *',
      fieldTerm: 'utm_term',
      fieldContent: 'utm_content',
      fieldId: 'utm_id',

      btnCopy: 'Copiar URL',
      btnClear: 'Limpiar',
      btnCopied: 'Copiado',

      previewTitle: 'Preview',
      previewSub: 'URL final en vivo, lista para copiar.',
      previewEmpty: 'Rellena los campos para ver la URL.',
      previewInvalidBase: 'URL base no válida.',

      hintsTitle: 'Buenas prácticas',
      hint1: 'Usa snake_case, sin espacios ni mayúsculas.',
      hint2: 'Mantén los medium dentro del set estándar: email, cpc, social, organic, referral, display, affiliate, print.',
      hint3: 'Sé consistente: el mismo source siempre con el mismo medium.',
      hint4: 'utm_id ayuda a cruzar con tu plataforma de ads.',

      validatorTitle: 'Validator',
      validatorSub: 'Pega una URL y analízala al detalle.',
      fieldUrlToValidate: 'URL a analizar',
      btnValidate: 'Analizar',
      resultsTitle: 'Resultados',
      resultsEmpty: 'Aún no has analizado ninguna URL.',
      colParam: 'Parámetro',
      colValue: 'Valor',
      colStatus: 'Estado',

      statusOk: 'OK',
      statusWarn: 'Warning',
      statusErr: 'Error',

      issueRequired: 'Requerido. Falta este parámetro.',
      issueEmpty: 'Valor vacío.',
      issueDuplicate: 'Parámetro duplicado.',
      issueSpaces: 'Contiene espacios.',
      issueUppercase: 'Contiene mayúsculas.',
      issueNonAscii: 'Contiene caracteres no ASCII.',
      issueUnknown: 'Parámetro UTM no estándar.',
      issueSnakeCase: 'Solo se permiten a-z, 0-9 y guiones bajos (snake_case).',
      issueMediumStd: 'Medium fuera del set estándar.',

      summaryOne: '{errors} error, {warnings} warning',
      summaryMany: '{errors} errores, {warnings} warnings',
      summaryClean: 'Todo en orden.',
      summaryInvalid: 'La URL no es válida.',

      bulkTitle: 'Bulk',
      bulkSub: 'Pega un CSV con columnas source, medium, campaign, term, content. Usa la URL base del Builder.',
      bulkCsvLabel: 'CSV',
      bulkCsvHint: 'Primera fila = cabecera. Se aceptan comas o punto y coma.',
      bulkRun: 'Generar URLs',
      bulkCopyAll: 'Copiar todas',
      bulkDownload: 'Descargar CSV',
      bulkColRow: 'Fila',
      bulkNoBase: 'Falta la URL base.',
      bulkBadBase: 'URL base no válida.',
      bulkNoCsv: 'El CSV está vacío.',
      bulkNoSource: 'Falta source',
      bulkNoMedium: 'Falta medium',
      bulkNoCampaign: 'Falta campaign',
      bulkGenerated: '{ok} URLs generadas, {err} filas con error.',
      bulkCopiedAll: 'URLs copiadas',

      recentsTitle: 'Recientes',
      recentsSub: 'Las últimas 10 URLs que has generado, guardadas en tu navegador.',
      recentsEmpty: 'Aún no has generado ninguna URL.',
      recentsClear: 'Borrar todas',
      recentsCopied: 'URL copiada',

      footerBy: 'By',
      footerRole: 'Data Analyst',
      footerCoffee: 'Buy me a coffee',
      footerTag: 'Turning complexity into clarity',

      timeNow: 'ahora',
      timeM: 'hace {n}m',
      timeH: 'hace {n}h',
      timeD: 'hace {n}d',
    },
    en: {
      skipLink: 'Skip to content',
      tagline: 'Build and validate consistent UTMs, locally.',
      portfolio: 'Portfolio',
      privacy: 'Everything runs in your browser. Zero uploads, zero tracking.',

      tabBuilder: 'Builder',
      tabValidator: 'Validator',
      tabBulk: 'Bulk',
      tabRecents: 'Recent',

      strict: 'Strict mode',
      strictOn: 'Strict mode on',
      strictOff: 'Strict mode off',

      builderTitle: 'Builder',
      builderSub: 'Form with channel templates. Everything updates live.',
      fieldTemplate: 'Channel template',
      tplNone: 'No template',
      tplEmail: 'Email',
      tplGoogleAds: 'Google Ads',
      tplMetaAds: 'Meta Ads',
      tplLinkedinAds: 'LinkedIn Ads',
      tplOrganicSocial: 'Organic Social',
      tplInfluencer: 'Influencer / Partner',
      tplQrPrint: 'QR / Print',

      fieldBaseUrl: 'Base URL',
      hintBaseUrl: 'Without parameters. UTMs are appended below.',
      fieldSource: 'utm_source *',
      fieldMedium: 'utm_medium *',
      fieldCampaign: 'utm_campaign *',
      fieldTerm: 'utm_term',
      fieldContent: 'utm_content',
      fieldId: 'utm_id',

      btnCopy: 'Copy URL',
      btnClear: 'Clear',
      btnCopied: 'Copied',

      previewTitle: 'Preview',
      previewSub: 'Live final URL, ready to copy.',
      previewEmpty: 'Fill the fields to see the URL.',
      previewInvalidBase: 'Invalid base URL.',

      hintsTitle: 'Best practices',
      hint1: 'Use snake_case, no spaces, no uppercase.',
      hint2: 'Keep medium within the standard set: email, cpc, social, organic, referral, display, affiliate, print.',
      hint3: 'Be consistent: same source always with same medium.',
      hint4: 'utm_id helps you join with your ad platform.',

      validatorTitle: 'Validator',
      validatorSub: 'Paste a URL and check it in detail.',
      fieldUrlToValidate: 'URL to analyze',
      btnValidate: 'Analyze',
      resultsTitle: 'Results',
      resultsEmpty: 'No URL analyzed yet.',
      colParam: 'Parameter',
      colValue: 'Value',
      colStatus: 'Status',

      statusOk: 'OK',
      statusWarn: 'Warning',
      statusErr: 'Error',

      issueRequired: 'Required. This parameter is missing.',
      issueEmpty: 'Empty value.',
      issueDuplicate: 'Duplicate parameter.',
      issueSpaces: 'Contains spaces.',
      issueUppercase: 'Contains uppercase letters.',
      issueNonAscii: 'Contains non ASCII characters.',
      issueUnknown: 'Non standard UTM parameter.',
      issueSnakeCase: 'Only a-z, 0-9 and underscores allowed (snake_case).',
      issueMediumStd: 'Medium outside the standard set.',

      summaryOne: '{errors} error, {warnings} warning',
      summaryMany: '{errors} errors, {warnings} warnings',
      summaryClean: 'All good.',
      summaryInvalid: 'Invalid URL.',

      bulkTitle: 'Bulk',
      bulkSub: 'Paste a CSV with columns source, medium, campaign, term, content. Uses the Builder base URL.',
      bulkCsvLabel: 'CSV',
      bulkCsvHint: 'First row = header. Comma or semicolon accepted.',
      bulkRun: 'Generate URLs',
      bulkCopyAll: 'Copy all',
      bulkDownload: 'Download CSV',
      bulkColRow: 'Row',
      bulkNoBase: 'Missing base URL.',
      bulkBadBase: 'Invalid base URL.',
      bulkNoCsv: 'CSV is empty.',
      bulkNoSource: 'Missing source',
      bulkNoMedium: 'Missing medium',
      bulkNoCampaign: 'Missing campaign',
      bulkGenerated: '{ok} URLs generated, {err} rows with error.',
      bulkCopiedAll: 'URLs copied',

      recentsTitle: 'Recent',
      recentsSub: 'The last 10 URLs you generated, saved in your browser.',
      recentsEmpty: 'No URLs generated yet.',
      recentsClear: 'Clear all',
      recentsCopied: 'URL copied',

      footerBy: 'By',
      footerRole: 'Data Analyst',
      footerCoffee: 'Buy me a coffee',
      footerTag: 'Turning complexity into clarity',

      timeNow: 'now',
      timeM: '{n}m ago',
      timeH: '{n}h ago',
      timeD: '{n}d ago',
    },
  };

  const LS = {
    LANG: 'utm_lang',
    STRICT: 'utm_strict',
    RECENTS: 'utm_recents',
  };

  const STD_MEDIUMS = new Set(['email', 'cpc', 'social', 'organic', 'referral', 'display', 'affiliate', 'print']);
  const KNOWN_UTMS = new Set(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id']);
  const REQUIRED_UTMS = ['utm_source', 'utm_medium', 'utm_campaign'];

  const TEMPLATES = {
    email: { medium: 'email' },
    google_ads: { medium: 'cpc', source: 'google' },
    meta_ads: { medium: 'cpc', source: 'meta' },
    linkedin_ads: { medium: 'cpc', source: 'linkedin' },
    organic_social: { medium: 'social' },
    influencer: { medium: 'referral' },
    qr_print: { medium: 'print' },
  };

  /* =========================
     State
     ========================= */
  const state = {
    lang: 'es',
    strict: false,
    recents: [],
  };

  /* =========================
     Helpers
     ========================= */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.es;
    let s = dict[key] || key;
    if (vars) {
      Object.keys(vars).forEach(k => {
        s = s.replaceAll('{' + k + '}', vars[k]);
      });
    }
    return s;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    $$('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderRecents();
    const pu = $('#previewUrl');
    if (pu && pu.dataset.empty === '1') {
      pu.textContent = t('previewEmpty');
    }
  }

  function detectLang() {
    const saved = localStorage.getItem(LS.LANG);
    if (saved === 'es' || saved === 'en') return saved;
    const nav = (navigator.language || 'es').toLowerCase();
    return nav.startsWith('es') ? 'es' : 'en';
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem(LS.LANG, lang);
    applyI18n();
  }

  function toast(msg, icon) {
    const el = $('#toast');
    el.innerHTML = '';
    if (icon) {
      const i = document.createElement('i');
      i.className = icon;
      el.appendChild(i);
    }
    const span = document.createElement('span');
    span.textContent = msg;
    el.appendChild(span);
    el.classList.add('is-visible');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('is-visible'), 2000);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      return true;
    }
  }

  function relativeTime(ts) {
    const diff = Math.max(0, Date.now() - ts);
    const sec = Math.floor(diff / 1000);
    if (sec < 60) return t('timeNow');
    const min = Math.floor(sec / 60);
    if (min < 60) return t('timeM', { n: min });
    const hr = Math.floor(min / 60);
    if (hr < 24) return t('timeH', { n: hr });
    const d = Math.floor(hr / 24);
    return t('timeD', { n: d });
  }

  /* =========================
     Tabs
     ========================= */
  function initTabs() {
    $$('.tab').forEach(tab => {
      tab.addEventListener('click', () => activateTab(tab.dataset.tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const tabs = $$('.tab');
          const idx = tabs.indexOf(tab);
          const next = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
          tabs[next].focus();
          activateTab(tabs[next].dataset.tab);
        }
      });
    });
  }

  function activateTab(name) {
    $$('.tab').forEach(t => {
      const active = t.dataset.tab === name;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    $$('.panel').forEach(p => {
      const active = p.id === 'panel-' + name;
      p.classList.toggle('is-active', active);
      if (active) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
    if (name === 'recents') renderRecents();
  }

  /* =========================
     Builder
     ========================= */
  function initBuilder() {
    const fields = ['baseUrl', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
    fields.forEach(id => {
      $('#' + id).addEventListener('input', updatePreview);
    });
    $('#tpl').addEventListener('change', applyTemplate);
    $('#btnCopy').addEventListener('click', onCopyBuiltUrl);
    $('#btnClear').addEventListener('click', onClearBuilder);
    updatePreview();
  }

  function applyTemplate(e) {
    const key = e.target.value;
    if (!key || !TEMPLATES[key]) return;
    const tpl = TEMPLATES[key];
    if (tpl.medium !== undefined) $('#utm_medium').value = tpl.medium;
    if (tpl.source !== undefined && !$('#utm_source').value.trim()) {
      $('#utm_source').value = tpl.source;
    }
    updatePreview();
  }

  function readBuilder() {
    return {
      baseUrl: $('#baseUrl').value.trim(),
      utm_source: $('#utm_source').value.trim(),
      utm_medium: $('#utm_medium').value.trim(),
      utm_campaign: $('#utm_campaign').value.trim(),
      utm_term: $('#utm_term').value.trim(),
      utm_content: $('#utm_content').value.trim(),
      utm_id: $('#utm_id').value.trim(),
    };
  }

  function buildUrl(data) {
    if (!data.baseUrl) return { url: '', ok: false, reason: 'empty' };
    let url;
    try {
      url = new URL(data.baseUrl);
    } catch (_) {
      return { url: '', ok: false, reason: 'invalid' };
    }
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
    keys.forEach(k => {
      const v = data[k];
      if (v) {
        url.searchParams.set(k, v);
      } else {
        url.searchParams.delete(k);
      }
    });
    return { url: url.toString(), ok: true };
  }

  function renderColoredUrl(el, url) {
    el.innerHTML = '';
    el.dataset.empty = '0';
    const qIdx = url.indexOf('?');
    if (qIdx < 0) {
      const span = document.createElement('span');
      span.className = 'base';
      span.textContent = url;
      el.appendChild(span);
      return;
    }
    const base = document.createElement('span');
    base.className = 'base';
    base.textContent = url.slice(0, qIdx + 1);
    el.appendChild(base);

    const parts = url.slice(qIdx + 1).split('&');
    parts.forEach((pair, i) => {
      if (i > 0) {
        const amp = document.createElement('span');
        amp.className = 'amp';
        amp.textContent = '&';
        el.appendChild(amp);
      }
      const eq = pair.indexOf('=');
      if (eq < 0) {
        const k = document.createElement('span');
        k.className = 'param-key';
        k.textContent = pair;
        el.appendChild(k);
        return;
      }
      const k = document.createElement('span');
      k.className = 'param-key';
      k.textContent = pair.slice(0, eq + 1);
      el.appendChild(k);
      const v = document.createElement('span');
      v.className = 'param-val';
      v.textContent = pair.slice(eq + 1);
      el.appendChild(v);
    });
  }

  function updatePreview() {
    const data = readBuilder();
    const preview = $('#previewUrl');
    const meta = $('#previewMeta');
    meta.innerHTML = '';

    if (!data.baseUrl && !data.utm_source && !data.utm_medium && !data.utm_campaign) {
      preview.textContent = t('previewEmpty');
      preview.classList.add('is-empty');
      preview.dataset.empty = '1';
      return;
    }

    const built = buildUrl(data);
    if (!built.ok) {
      preview.textContent = built.reason === 'invalid' ? t('previewInvalidBase') : t('previewEmpty');
      preview.classList.add('is-empty');
      preview.dataset.empty = '1';
      return;
    }

    preview.classList.remove('is-empty');
    renderColoredUrl(preview, built.url);

    const missing = REQUIRED_UTMS.filter(k => !data[k]);
    if (missing.length > 0) {
      missing.forEach(m => addChip(meta, 'err', t('issueRequired') + ' ' + m));
    } else {
      addChip(meta, 'ok', t('statusOk'));
    }

    if (state.strict && data.utm_medium && !STD_MEDIUMS.has(data.utm_medium)) {
      addChip(meta, 'warn', t('issueMediumStd'));
    }
  }

  function addChip(container, kind, label) {
    const chip = document.createElement('span');
    chip.className = 'chip ' + kind;
    chip.textContent = label;
    container.appendChild(chip);
  }

  async function onCopyBuiltUrl() {
    const data = readBuilder();
    const missing = REQUIRED_UTMS.filter(k => !data[k]);
    if (missing.length > 0 || !data.baseUrl) return;
    const built = buildUrl(data);
    if (!built.ok) return;

    await copyText(built.url);
    const btn = $('#btnCopy');
    const label = btn.querySelector('[data-i18n]');
    const icon = btn.querySelector('i');
    const original = label.textContent;
    label.textContent = t('btnCopied') + ' ✓';
    icon.className = 'fa-solid fa-check';
    btn.disabled = true;
    setTimeout(() => {
      label.textContent = original;
      icon.className = 'fa-regular fa-copy';
      btn.disabled = false;
    }, 2000);

    pushRecent(built.url, data);
  }

  function onClearBuilder() {
    ['baseUrl', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'].forEach(id => {
      $('#' + id).value = '';
    });
    $('#tpl').value = '';
    updatePreview();
  }

  /* =========================
     Validator
     ========================= */
  function initValidator() {
    $('#btnValidate').addEventListener('click', runValidation);
    $('#btnValidateClear').addEventListener('click', () => {
      $('#urlToValidate').value = '';
      $('#resultsBody').innerHTML = '';
      $('#validationSummary').textContent = t('resultsEmpty');
    });
  }

  function parseParamsPreserveDuplicates(queryString) {
    const result = [];
    if (!queryString) return result;
    const pairs = queryString.split('&');
    pairs.forEach(pair => {
      if (!pair) return;
      const eq = pair.indexOf('=');
      let rawKey, rawVal, hasEq;
      if (eq < 0) {
        rawKey = pair;
        rawVal = '';
        hasEq = false;
      } else {
        rawKey = pair.slice(0, eq);
        rawVal = pair.slice(eq + 1);
        hasEq = true;
      }
      let key = rawKey;
      let val = rawVal;
      try { key = decodeURIComponent(rawKey.replace(/\+/g, ' ')); } catch (_) {}
      try { val = decodeURIComponent(rawVal.replace(/\+/g, ' ')); } catch (_) {}
      result.push({ key, value: val, hasEq });
    });
    return result;
  }

  function analyzeUrl(raw) {
    const analysis = { ok: false, rows: [], errors: 0, warnings: 0 };
    if (!raw) return analysis;

    let url;
    try { url = new URL(raw); } catch (_) { return analysis; }
    analysis.ok = true;

    const query = url.search.startsWith('?') ? url.search.slice(1) : url.search;
    const pairs = parseParamsPreserveDuplicates(query);

    const seen = new Map();
    pairs.forEach(p => {
      if (!p.key.toLowerCase().startsWith('utm_')) return;
      const k = p.key;
      if (!seen.has(k)) seen.set(k, []);
      seen.get(k).push(p);
    });

    const rows = [];
    const strict = state.strict;

    REQUIRED_UTMS.forEach(k => {
      if (!seen.has(k)) {
        rows.push({ param: k, value: '', status: 'err', issues: [t('issueRequired')] });
      }
    });

    seen.forEach((occurrences, key) => {
      if (occurrences.length > 1) {
        occurrences.forEach(occ => {
          const issues = [];
          const checks = checkValue(key, occ.value, strict);
          issues.push(t('issueDuplicate'));
          checks.issues.forEach(i => issues.push(i));
          rows.push({ param: key, value: occ.value, status: 'err', issues });
        });
        return;
      }
      const occ = occurrences[0];
      const checks = checkValue(key, occ.value, strict);
      rows.push({ param: key, value: occ.value, status: checks.status, issues: checks.issues });
    });

    rows.sort((a, b) => {
      const order = { err: 0, warn: 1, ok: 2 };
      if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
      return a.param.localeCompare(b.param);
    });

    rows.forEach(r => {
      if (r.status === 'err') analysis.errors++;
      else if (r.status === 'warn') analysis.warnings++;
    });

    analysis.rows = rows;
    return analysis;
  }

  function checkValue(key, value, strict) {
    const issues = [];
    let status = 'ok';

    const isKnown = KNOWN_UTMS.has(key);
    if (!isKnown) {
      issues.push(t('issueUnknown'));
      status = worse(status, 'warn');
    }

    if (value === '') {
      issues.push(t('issueEmpty'));
      status = worse(status, 'err');
      return { status, issues };
    }

    if (/\s/.test(value) || /\+/.test(value)) {
      issues.push(t('issueSpaces'));
      status = worse(status, 'warn');
    }

    if (/[A-Z]/.test(value)) {
      issues.push(t('issueUppercase'));
      status = worse(status, 'warn');
    }

    /* eslint-disable-next-line no-control-regex */
    if (/[^\x00-\x7F]/.test(value)) {
      issues.push(t('issueNonAscii'));
      status = worse(status, strict ? 'err' : 'warn');
    }

    if (strict) {
      if (!/^[a-z0-9_]+$/.test(value)) {
        if (!issues.includes(t('issueSnakeCase'))) issues.push(t('issueSnakeCase'));
        status = worse(status, 'err');
      }
      if (key === 'utm_medium' && !STD_MEDIUMS.has(value)) {
        issues.push(t('issueMediumStd'));
        status = worse(status, 'err');
      }
    }

    return { status, issues };
  }

  function worse(a, b) {
    const order = { ok: 0, warn: 1, err: 2 };
    return order[a] >= order[b] ? a : b;
  }

  function runValidation() {
    const raw = $('#urlToValidate').value.trim();
    const body = $('#resultsBody');
    const summary = $('#validationSummary');
    body.innerHTML = '';

    if (!raw) {
      summary.textContent = t('resultsEmpty');
      return;
    }

    const analysis = analyzeUrl(raw);
    if (!analysis.ok) {
      summary.textContent = t('summaryInvalid');
      return;
    }

    analysis.rows.forEach(row => {
      const tr = document.createElement('tr');

      const tdKey = document.createElement('td');
      const codeKey = document.createElement('code');
      codeKey.className = 'mono';
      codeKey.textContent = row.param;
      tdKey.appendChild(codeKey);

      const tdVal = document.createElement('td');
      if (row.value) {
        const codeVal = document.createElement('code');
        codeVal.className = 'mono';
        codeVal.textContent = row.value;
        tdVal.appendChild(codeVal);
      } else {
        tdVal.textContent = '-';
      }

      const tdStatus = document.createElement('td');
      const pill = document.createElement('span');
      pill.className = 'status-pill ' + row.status;
      pill.textContent = row.status === 'ok' ? t('statusOk') : row.status === 'warn' ? t('statusWarn') : t('statusErr');
      tdStatus.appendChild(pill);
      if (row.issues && row.issues.length > 0) {
        const ul = document.createElement('ul');
        ul.className = 'issue-list';
        row.issues.forEach(issue => {
          const li = document.createElement('li');
          li.textContent = issue;
          ul.appendChild(li);
        });
        tdStatus.appendChild(ul);
      }

      tr.appendChild(tdKey);
      tr.appendChild(tdVal);
      tr.appendChild(tdStatus);
      body.appendChild(tr);
    });

    if (analysis.errors === 0 && analysis.warnings === 0) {
      summary.textContent = t('summaryClean');
    } else {
      summary.textContent = t('summaryMany', { errors: analysis.errors, warnings: analysis.warnings });
    }
  }

  /* =========================
     Bulk
     ========================= */
  let bulkLastUrls = [];

  function initBulk() {
    $('#btnBulkRun').addEventListener('click', runBulk);
    $('#btnBulkCopyAll').addEventListener('click', bulkCopyAll);
    $('#btnBulkDownload').addEventListener('click', bulkDownload);

    const base = $('#baseUrl');
    const bulkBase = $('#bulkBaseUrl');
    base.addEventListener('input', () => {
      if (!bulkBase.value) bulkBase.value = base.value;
    });
  }

  function runBulk() {
    const base = $('#bulkBaseUrl').value.trim() || $('#baseUrl').value.trim();
    const csv = $('#bulkCsv').value.trim();
    const summary = $('#bulkSummary');
    const table = $('#bulkTable');
    const body = $('#bulkBody');
    body.innerHTML = '';
    table.hidden = true;
    $('#btnBulkCopyAll').disabled = true;
    $('#btnBulkDownload').disabled = true;
    bulkLastUrls = [];

    if (!base) { summary.textContent = t('bulkNoBase'); return; }
    try { new URL(base); } catch (_) { summary.textContent = t('bulkBadBase'); return; }
    if (!csv) { summary.textContent = t('bulkNoCsv'); return; }

    const parsed = Papa.parse(csv, {
      header: true,
      skipEmptyLines: true,
      transformHeader: h => h.trim().toLowerCase(),
    });
    const rows = parsed.data || [];
    if (rows.length === 0) { summary.textContent = t('bulkNoCsv'); return; }

    let okCount = 0;
    let errCount = 0;

    rows.forEach((row, idx) => {
      const tr = document.createElement('tr');
      const errs = [];

      const source = (row.source || '').trim();
      const medium = (row.medium || '').trim();
      const campaign = (row.campaign || '').trim();
      const term = (row.term || '').trim();
      const content = (row.content || '').trim();
      const id = (row.id || row.utm_id || '').trim();

      if (!source) errs.push(t('bulkNoSource'));
      if (!medium) errs.push(t('bulkNoMedium'));
      if (!campaign) errs.push(t('bulkNoCampaign'));

      let urlStr = '';
      if (errs.length === 0) {
        const built = buildUrl({
          baseUrl: base,
          utm_source: source,
          utm_medium: medium,
          utm_campaign: campaign,
          utm_term: term,
          utm_content: content,
          utm_id: id,
        });
        if (built.ok) {
          urlStr = built.url;
          bulkLastUrls.push(urlStr);
          okCount++;
        } else {
          errs.push(t('bulkBadBase'));
        }
      }
      if (errs.length > 0) errCount++;

      const tdN = document.createElement('td');
      tdN.textContent = String(idx + 1);

      const tdRow = document.createElement('td');
      const rowParts = [source, medium, campaign].filter(Boolean).join(' · ');
      tdRow.textContent = rowParts || '-';

      const tdUrl = document.createElement('td');
      if (urlStr) {
        const code = document.createElement('code');
        code.className = 'mono';
        code.textContent = urlStr;
        tdUrl.appendChild(code);
      } else {
        tdUrl.textContent = '-';
      }

      const tdStatus = document.createElement('td');
      const pill = document.createElement('span');
      if (errs.length === 0) {
        pill.className = 'status-pill ok';
        pill.textContent = t('statusOk');
      } else {
        pill.className = 'status-pill err';
        pill.textContent = t('statusErr');
      }
      tdStatus.appendChild(pill);
      if (errs.length > 0) {
        const ul = document.createElement('ul');
        ul.className = 'issue-list';
        errs.forEach(e => {
          const li = document.createElement('li');
          li.textContent = e;
          ul.appendChild(li);
        });
        tdStatus.appendChild(ul);
      }

      tr.appendChild(tdN);
      tr.appendChild(tdRow);
      tr.appendChild(tdUrl);
      tr.appendChild(tdStatus);
      body.appendChild(tr);
    });

    table.hidden = false;
    summary.textContent = t('bulkGenerated', { ok: okCount, err: errCount });
    $('#btnBulkCopyAll').disabled = bulkLastUrls.length === 0;
    $('#btnBulkDownload').disabled = bulkLastUrls.length === 0;
  }

  async function bulkCopyAll() {
    if (bulkLastUrls.length === 0) return;
    await copyText(bulkLastUrls.join('\n'));
    toast(t('bulkCopiedAll'), 'fa-solid fa-check');
  }

  function bulkDownload() {
    if (bulkLastUrls.length === 0) return;
    const csv = 'url\n' + bulkLastUrls.map(u => '"' + u.replaceAll('"', '""') + '"').join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'utm_bulk_' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  /* =========================
     Recents
     ========================= */
  function loadRecents() {
    try {
      const raw = localStorage.getItem(LS.RECENTS);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }

  function saveRecents() {
    try { localStorage.setItem(LS.RECENTS, JSON.stringify(state.recents)); } catch (_) {}
  }

  function pushRecent(url, data) {
    state.recents = state.recents.filter(r => r.url !== url);
    state.recents.unshift({
      url,
      ts: Date.now(),
      source: data.utm_source,
      medium: data.utm_medium,
      campaign: data.utm_campaign,
    });
    if (state.recents.length > 10) state.recents.length = 10;
    saveRecents();
    renderRecents();
  }

  function renderRecents() {
    const list = $('#recentsList');
    const empty = $('#recentsEmpty');
    if (!list) return;
    list.innerHTML = '';
    if (state.recents.length === 0) {
      empty.hidden = false;
      empty.textContent = t('recentsEmpty');
      return;
    }
    empty.hidden = true;

    state.recents.forEach((r, i) => {
      const li = document.createElement('li');
      li.className = 'recent-item';

      const urlWrap = document.createElement('div');
      urlWrap.className = 'recent-url';
      const code = document.createElement('code');
      code.className = 'mono';
      code.textContent = r.url;
      urlWrap.appendChild(code);

      const meta = document.createElement('span');
      meta.className = 'recent-meta';
      meta.textContent = relativeTime(r.ts);

      const actions = document.createElement('div');
      actions.className = 'recent-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'icon-btn';
      copyBtn.title = t('btnCopy');
      copyBtn.setAttribute('aria-label', t('btnCopy'));
      copyBtn.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i>';
      copyBtn.addEventListener('click', async () => {
        await copyText(r.url);
        toast(t('recentsCopied'), 'fa-solid fa-check');
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-btn';
      delBtn.title = t('recentsClear');
      delBtn.setAttribute('aria-label', t('recentsClear'));
      delBtn.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
      delBtn.addEventListener('click', () => {
        state.recents.splice(i, 1);
        saveRecents();
        renderRecents();
      });

      actions.appendChild(copyBtn);
      actions.appendChild(delBtn);

      li.appendChild(urlWrap);
      li.appendChild(meta);
      li.appendChild(actions);
      list.appendChild(li);
    });
  }

  /* =========================
     Strict mode
     ========================= */
  function initStrict() {
    const tog = $('#strictToggle');
    tog.checked = state.strict;
    tog.addEventListener('change', () => {
      state.strict = tog.checked;
      try { localStorage.setItem(LS.STRICT, state.strict ? '1' : '0'); } catch (_) {}
      updatePreview();
      if ($('#urlToValidate').value.trim()) runValidation();
      toast(state.strict ? t('strictOn') : t('strictOff'), state.strict ? 'fa-solid fa-shield-halved' : 'fa-solid fa-shield');
    });
  }

  /* =========================
     Lang switch
     ========================= */
  function initLang() {
    $$('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });
  }

  /* =========================
     Recents clear all
     ========================= */
  function initRecents() {
    $('#btnClearRecents').addEventListener('click', () => {
      state.recents = [];
      saveRecents();
      renderRecents();
    });
  }

  /* =========================
     Boot
     ========================= */
  function boot() {
    state.lang = detectLang();
    try { state.strict = localStorage.getItem(LS.STRICT) === '1'; } catch (_) {}
    state.recents = loadRecents();

    initLang();
    initTabs();
    initStrict();
    initBuilder();
    initValidator();
    initBulk();
    initRecents();

    applyI18n();
    updatePreview();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

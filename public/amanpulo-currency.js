(() => {
  'use strict';

  const API_URL = 'https://open.er-api.com/v6/latest/USD';
  const STORE_KEY = 'amanpuloCurrency';
  const CACHE_KEY = 'amanpuloFxRatesV1';
  const CACHE_TTL = 24 * 60 * 60 * 1000;
  const DEFAULT_CODE = 'USD';
  const EXCLUDED_CODES = new Set(['NGN', 'XAG', 'XAU', 'XDR', 'XPD', 'XPT', 'XXX', 'XTS']);
  const FALLBACK_RATES = {
    USD: 1, PHP: 63.755001, EUR: 0.913638, GBP: 0.76313, SGD: 1.290683,
    JPY: 159.51762, AUD: 1.502995, AED: 3.6725, CAD: 1.42427
  };

  const style = document.createElement('style');
  style.id = 'aman-currency-switcher-styles';
  style.textContent = `
    .aman-currency-control{display:inline-flex;align-items:center;gap:6px;margin:0 12px 0 0;white-space:nowrap;vertical-align:middle;font:inherit;position:relative;z-index:1002}
    .aman-currency-control label{font-size:10px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
    .aman-currency-control select{box-sizing:border-box;max-width:19vw;width:142px;min-width:82px;padding:5px 15px 5px 4px;border:0;border-bottom:1px solid currentColor;border-radius:0;background:transparent;color:inherit;font:inherit;font-size:11px;line-height:1.3;cursor:pointer}
    .aman-currency-control select:focus-visible{outline:1px solid currentColor;outline-offset:2px}
    .aman-currency-status{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
    @media(max-width:760px){.aman-currency-control{gap:3px;margin-right:6px}.aman-currency-control label{display:none}.aman-currency-control select{width:94px;max-width:25vw;min-width:72px;font-size:10px;padding-left:2px}}
  `;
  (document.head || document.documentElement).appendChild(style);

  const currencyNames = (() => {
    try { return new Intl.DisplayNames(['en'], { type: 'currency' }); }
    catch (_) { return null; }
  })();

  const getCurrencyName = (code) => {
    try {
      return currencyNames ? currencyNames.of(code) : code;
    } catch (_) {
      return code;
    }
  };

  const isDisplayCurrency = (code) => {
    if (!/^[A-Z]{3}$/.test(code) || EXCLUDED_CODES.has(code)) return false;
    try {
      new Intl.NumberFormat('en', { style: 'currency', currency: code }).format(0);
      return true;
    } catch (_) {
      return false;
    }
  };

  const control = document.createElement('div');
  control.className = 'aman-currency-control';
  control.innerHTML = '<label for="aman-display-currency">Currency</label><select id="aman-display-currency" aria-label="Display currency" title="Display currency; converted amounts are indicative and Aman may use different booking rates"></select><span class="aman-currency-status" id="aman-currency-status" role="status" aria-live="polite"></span>';

  const select = control.querySelector('select');
  const status = control.querySelector('.aman-currency-status');
  let rates = { ...FALLBACK_RATES };
  let selectedCode = DEFAULT_CODE;
  let sourceTimestamp = '';

  function renderOptions() {
    const codes = Object.keys(rates).filter((code) => code !== 'NGN' && isDisplayCurrency(code));
    if (!codes.includes('USD')) codes.unshift('USD');
    const names = new Map(codes.map((code) => [code, getCurrencyName(code)]));
    const sorted = [...new Set(codes)].sort((a, b) => {
      if (a === DEFAULT_CODE) return -1;
      if (b === DEFAULT_CODE) return 1;
      return names.get(a).localeCompare(names.get(b)) || a.localeCompare(b);
    });
    select.replaceChildren(...sorted.map((code) => {
      const option = document.createElement('option');
      option.value = code;
      option.textContent = `${code} — ${names.get(code)}`;
      return option;
    }));
    if (!sorted.includes(selectedCode)) selectedCode = DEFAULT_CODE;
    select.value = selectedCode;
  }

  function currencyFormatter(code) {
    return new Intl.NumberFormat('en', {
      style: 'currency', currency: code, currencyDisplay: 'code', maximumFractionDigits: 0
    });
  }

  function convertedAmount(rawAmount, code) {
    const amount = Number(rawAmount.replace(/,/g, ''));
    const rate = rates[code];
    if (!Number.isFinite(amount) || !Number.isFinite(rate)) return null;
    try { return currencyFormatter(code).format(amount * rate); }
    catch (_) { return null; }
  }

  const amountPattern = /(?:\bUSD\s*|\bUS\$\s*|\$\s*)(\d[\d,]*(?:\.\d+)?)/g;

  function updatePriceNode(node) {
    if (node.nodeType !== Node.TEXT_NODE || !node.parentElement) return;
    if (node.parentElement.closest('script,style,noscript,select,option,#aman-currency-switcher-styles,.aman-currency-control')) return;
    if (node.__amanCurrencyOriginal === undefined) node.__amanCurrencyOriginal = node.nodeValue;
    const original = node.__amanCurrencyOriginal;
    if (!amountPattern.test(original)) {
      amountPattern.lastIndex = 0;
      return;
    }
    amountPattern.lastIndex = 0;
    node.nodeValue = original.replace(amountPattern, (whole, amount) => convertedAmount(amount, selectedCode) || whole);
  }

  function updateAllPrices(root = document.body) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) updatePriceNode(walker.currentNode);
    if (root.nodeType === Node.TEXT_NODE) updatePriceNode(root);
  }

  function updateBookingLinks() {
    document.querySelectorAll('a[href]').forEach((link) => {
      let url;
      try { url = new URL(link.href); } catch (_) { return; }
      if (url.hostname.endsWith('aman.com') && /\/aman\/reservation(?:\/|$)/.test(url.pathname)) {
        url.searchParams.set('currency', selectedCode);
        link.href = url.href;
      }
    });
  }

  function setStatus() {
    const stamp = sourceTimestamp ? ` Exchange rates updated ${sourceTimestamp}.` : ' A cached or fallback rate may be used.';
    status.textContent = `Converted amounts are indicative estimates; Aman may use different booking rates.${stamp}`;
    select.title = status.textContent;
  }

  function applyCurrency(code, persist = true) {
    selectedCode = code !== 'NGN' && rates[code] && isDisplayCurrency(code) ? code : DEFAULT_CODE;
    select.value = selectedCode;
    if (persist) {
      try { localStorage.setItem(STORE_KEY, selectedCode); } catch (_) {}
    }
    updateAllPrices();
    updateBookingLinks();
    setStatus();
  }

  function insertControl() {
    if (document.getElementById('aman-currency-control')) return;
    control.id = 'aman-currency-control';
    const right = document.querySelector('.main-header__right');
    if (!right) return;
    const booking = right.querySelector('.aman-booking-bar-section');
    if (booking && booking.parentNode === right) right.insertBefore(control, booking);
    else {
      const language = right.querySelector('.main-header__language-switcher');
      if (language && language.parentNode === right) language.insertAdjacentElement('afterend', control);
      else right.prepend(control);
    }
    renderOptions();
    select.addEventListener('change', () => applyCurrency(select.value));
  }

  function loadCachedRates() {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (cached && cached.rates && cached.savedAt && Date.now() - cached.savedAt < CACHE_TTL) {
        const usable = Object.fromEntries(Object.entries(cached.rates).filter(([code, rate]) => code !== 'NGN' && isDisplayCurrency(code) && Number.isFinite(rate)));
        if (usable.USD === 1 && Object.keys(usable).length > 1) {
          rates = usable;
          sourceTimestamp = cached.timestamp || '';
          return true;
        }
      }
    } catch (_) {}
    return false;
  }

  async function fetchRates() {
    try {
      const response = await fetch(API_URL, { mode: 'cors', cache: 'no-cache' });
      if (!response.ok) throw new Error(`Exchange-rate service returned HTTP ${response.status}`);
      const payload = await response.json();
      if (payload.result !== 'success' || payload.base_code !== 'USD' || !payload.rates) throw new Error('Exchange-rate data unavailable');
      const usable = Object.fromEntries(Object.entries(payload.rates).filter(([code, rate]) => code !== 'NGN' && isDisplayCurrency(code) && Number.isFinite(rate)));
      usable.USD = 1;
      rates = usable;
      sourceTimestamp = payload.time_last_update_utc || '';
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ rates, timestamp: sourceTimestamp, savedAt: Date.now() }));
      } catch (_) {}
      const oldChoice = (() => { try { return localStorage.getItem(STORE_KEY); } catch (_) { return null; } })();
      renderOptions();
      if (oldChoice && oldChoice !== 'NGN' && rates[oldChoice]) applyCurrency(oldChoice, false);
      else applyCurrency(selectedCode, false);
    } catch (_) {
      setStatus();
    }
  }

  function start() {
    let remembered = null;
    try { remembered = localStorage.getItem(STORE_KEY); } catch (_) {}
    selectedCode = remembered && remembered !== 'NGN' ? remembered : DEFAULT_CODE;
    loadCachedRates();
    renderOptions();
    if (rates[selectedCode]) selectedCode = selectedCode;
    else selectedCode = DEFAULT_CODE;
    insertControl();
    applyCurrency(selectedCode, false);
    updateAllPrices();
    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) updatePriceNode(node);
          else if (node.nodeType === Node.ELEMENT_NODE) updateAllPrices(node);
        });
      });
    });
    if (document.body) observer.observe(document.body, { childList: true, subtree: true });
    fetchRates();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();

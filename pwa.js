/* PWA bootstrap shared by every page.
   - LINE's in-app browser can't play speech or install apps: ask LINE to
     reopen the page in the phone's real browser (keeps the #hash).
   - Registers the service worker (only on https / localhost; file:// is
     skipped so the pages still work when opened straight from disk). */
(function () {
  if (/\bLine\//i.test(navigator.userAgent) && !/[?&]openExternalBrowser=1/.test(location.search)) {
    location.replace(location.pathname + '?openExternalBrowser=1' + location.hash);
    return;
  }
  var secure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if ('serviceWorker' in navigator && secure) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();

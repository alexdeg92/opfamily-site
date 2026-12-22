// Talks to the publisher service that runs on the creator's own computer.
// The service holds the TikTok credentials and tokens; this page never sees them.
window.PUBLISHER_API = 'http://127.0.0.1:8787';
window.publisherFetch = function (path, opts) {
  opts = opts || {};
  return fetch(window.PUBLISHER_API + path, Object.assign({ mode: 'cors', cache: 'no-store' }, opts))
    .then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { throw new Error(j.error || ('HTTP ' + r.status)); }
        return j;
      });
    });
};
window.connectTikTok = function (btn, msgEl) {
  if (btn) { btn.disabled = true; btn.textContent = 'Opening TikTok...'; }
  window.publisherFetch('/api/auth/start').then(function (j) {
    location.href = j.url;
  }).catch(function () {
    if (btn) { btn.disabled = false; btn.textContent = 'Connect TikTok'; }
    if (msgEl) { msgEl.hidden = false; msgEl.textContent = 'The publisher service is not running on this computer. Start it, then try again.'; }
  });
};
